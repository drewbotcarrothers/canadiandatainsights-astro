#!/usr/bin/env python3
"""
Ingest 4 high-intent official Statistics Canada CSV ZIP tables:
  1. New Housing Price Index (NHPI) by CMA/province, monthly (Table 18-10-0205-01)
     -> src/data/statcan/nhpi.json
  2. Survey of Household Spending by province (Table 11-10-0222-01)
     -> src/data/statcan/household-spending.json
  3. Canadian Undergraduate Tuition Fees by province & field (Table 37-10-0045-01)
     -> src/data/statcan/tuition-fees.json
  4. Life Expectancy at birth and age 65 by province (Table 13-10-0114-01)
     -> src/data/statcan/life-expectancy.json

Zero third-party dependencies (Python 3.10+ stdlib only).
"""

from __future__ import annotations

import argparse
import csv
import io
import json
import sys
import urllib.request
import zipfile
from collections import defaultdict
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "src" / "data" / "statcan"

TABLES = {
    "nhpi": {
        "pid": "18100205",
        "table_id": "18-10-0205-01",
        "title": "New housing price index, monthly",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/18100205-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810020501",
    },
    "spending": {
        "pid": "11100222",
        "table_id": "11-10-0222-01",
        "title": "Household spending, Canada, regions and provinces",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/11100222-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1110022201",
    },
    "tuition": {
        "pid": "37100045",
        "table_id": "37-10-0045-01",
        "title": "Canadian and international tuition fees by level of study (current dollars)",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/37100045-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3710004501",
    },
    "life": {
        "pid": "13100114",
        "table_id": "13-10-0114-01",
        "title": "Life expectancy and other elements of the complete life table, three-year estimates, Canada, all provinces except Prince Edward Island",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/13100114-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1310011401",
    },
}


def download_csv_rows(zip_url: str, pid: str):
    req = urllib.request.Request(
        zip_url,
        headers={"User-Agent": "CanadianDataInsights/1.0 (+https://canadiandatainsights.com)"},
    )
    with urllib.request.urlopen(req, timeout=180) as resp:
        raw = resp.read()
    with zipfile.ZipFile(io.BytesIO(raw)) as zf:
        csv_name = f"{pid}.csv"
        if csv_name not in zf.namelist():
            csv_candidates = [n for n in zf.namelist() if n.endswith(".csv") and "MetaData" not in n]
            csv_name = csv_candidates[0]
        with zf.open(csv_name) as f:
            text_stream = io.TextIOWrapper(f, encoding="utf-8-sig", newline="")
            reader = csv.DictReader(text_stream)
            yield reader.fieldnames or []
            for row in reader:
                yield row


def parse_float(val: str | None) -> float | None:
    if not val:
        return None
    try:
        return float(val)
    except ValueError:
        return None


def ingest_nhpi():
    meta = TABLES["nhpi"]
    gen = download_csv_rows(meta["url"], meta["pid"])
    fields = next(gen)
    print(f"[nhpi] columns: {fields}")

    comp_col = next((c for c in fields if "new housing" in c.lower()), fields[3])
    # geo -> ref_month -> {total, house, land}
    by_geo: dict[str, dict[str, dict[str, float]]] = defaultdict(lambda: defaultdict(dict))

    for row in gen:
        ref = (row.get("REF_DATE") or "").strip()
        if not ref or ref < "2019-01":
            continue
        comp = (row.get(comp_col) or "").strip().lower()
        if comp == "total (house and land)":
            ckey = "total"
        elif comp == "house only":
            ckey = "house"
        elif comp == "land only":
            ckey = "land"
        else:
            continue
        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        geo = (row.get("GEO") or "").strip()
        by_geo[geo][ref][ckey] = round(val, 1)

    all_months = sorted({m for g in by_geo.values() for m in g})
    latest = all_months[-1] if all_months else ""
    prev = all_months[-2] if len(all_months) >= 2 else ""
    yago = f"{int(latest[:4]) - 1}{latest[4:]}" if latest else ""

    rows = []
    for geo, mmap in sorted(by_geo.items()):
        cur = mmap.get(latest, {}).get("total")
        if cur is None:
            continue
        p_val = mmap.get(prev, {}).get("total")
        y_val = mmap.get(yago, {}).get("total")
        base_2019 = mmap.get("2019-12", {}).get("total")
        mom = round(((cur - p_val) / p_val) * 100, 2) if p_val else None
        yoy = round(((cur - y_val) / y_val) * 100, 1) if y_val else None
        since_2019 = round(((cur - base_2019) / base_2019) * 100, 1) if base_2019 else None
        rows.append({
            "geo": geo,
            "index": cur,
            "houseIndex": mmap.get(latest, {}).get("house"),
            "landIndex": mmap.get(latest, {}).get("land"),
            "momPct": mom,
            "yoyPct": yoy,
            "since2019Pct": since_2019,
        })

    rows.sort(key=lambda r: (r["yoyPct"] if r["yoyPct"] is not None else -999), reverse=True)
    out = {
        "retrieved": date.today().isoformat(),
        "referenceMonth": latest,
        "indexBase": "December 2016 = 100",
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "geographies": rows,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "nhpi.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote nhpi.json ({len(rows)} geographies, ref {latest})")


def ingest_spending():
    meta = TABLES["spending"]
    gen = download_csv_rows(meta["url"], meta["pid"])
    fields = next(gen)
    print(f"[spending] columns: {fields}")

    cat_col = next((c for c in fields if "household expenditure" in c.lower() or "expenditure" in c.lower()), fields[3])
    stat_col = next((c for c in fields if "statistic" in c.lower()), None)

    wanted = {
        "total expenditure": "totalExpenditure",
        "total current consumption": "currentConsumption",
        "food": "food",
        "food expenditures": "food",
        "shelter": "shelter",
        "household operations": "householdOperations",
        "transportation": "transportation",
        "health care": "healthCare",
        "clothing and accessories": "clothing",
        "recreation": "recreation",
        "education": "education",
        "income taxes": "incomeTaxes",
        "personal insurance payments and pension contributions": "insurancePensions",
    }

    by_year: dict[str, dict[str, dict[str, int]]] = defaultdict(lambda: defaultdict(dict))
    sample_stats = set()
    for row in gen:
        if stat_col:
            st = (row.get(stat_col) or "").strip()
            if len(sample_stats) < 8:
                sample_stats.add(st)
            if st and "average expenditure per household" not in st.lower():
                continue
        cat = (row.get(cat_col) or "").strip().lower()
        key = wanted.get(cat)
        if not key:
            continue
        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        ref = (row.get("REF_DATE") or "").strip()[:4]
        geo = (row.get("GEO") or "").strip()
        by_year[ref][geo][key] = int(round(val))

    print(f"[spending] sample stats={sorted(sample_stats)}")
    years = sorted(by_year.keys())
    latest = years[-1] if years else ""
    geos = []
    for geo, metrics in sorted(by_year.get(latest, {}).items()):
        if "totalExpenditure" not in metrics and "currentConsumption" not in metrics:
            continue
        geos.append({"geo": geo, **metrics})
    geos.sort(key=lambda r: r.get("totalExpenditure") or r.get("currentConsumption") or 0, reverse=True)

    out = {
        "retrieved": date.today().isoformat(),
        "referenceYear": latest,
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "geographies": geos,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "household-spending.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote household-spending.json ({len(geos)} geographies, ref {latest})")


def ingest_tuition():
    meta = TABLES["tuition"]
    gen = download_csv_rows(meta["url"], meta["pid"])
    fields = next(gen)
    print(f"[tuition] columns: {fields}")

    level_col = next((c for c in fields if "level of study" in c.lower()), fields[3])
    # Collect Canadian undergraduate & Canadian graduate + International undergraduate
    by_year: dict[str, dict[str, dict[str, int]]] = defaultdict(lambda: defaultdict(dict))
    sample_levels = set()

    for row in gen:
        lvl = (row.get(level_col) or "").strip()
        if len(sample_levels) < 12:
            sample_levels.add(lvl)
        l_low = lvl.lower()
        if l_low == "canadian undergraduate":
            k = "canadianUndergrad"
        elif l_low == "canadian graduate":
            k = "canadianGrad"
        elif l_low == "international undergraduate":
            k = "intlUndergrad"
        elif l_low == "international graduate":
            k = "intlGrad"
        else:
            continue
        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        ref = (row.get("REF_DATE") or "").strip()
        geo = (row.get("GEO") or "").strip()
        by_year[ref][geo][k] = int(round(val))

    print(f"[tuition] sample levels={sorted(sample_levels)}")
    years = sorted(by_year.keys())
    latest = years[-1] if years else ""
    prev = years[-2] if len(years) >= 2 else ""

    geos = []
    for geo, metrics in sorted(by_year.get(latest, {}).items()):
        cur_u = metrics.get("canadianUndergrad")
        if cur_u is None:
            continue
        prev_u = by_year.get(prev, {}).get(geo, {}).get("canadianUndergrad")
        yoy = round(((cur_u - prev_u) / prev_u) * 100, 1) if prev_u and prev_u > 0 else None
        geos.append({
            "geo": geo,
            "canadianUndergrad": cur_u,
            "canadianGrad": metrics.get("canadianGrad"),
            "intlUndergrad": metrics.get("intlUndergrad"),
            "intlGrad": metrics.get("intlGrad"),
            "yoyUndergradPct": yoy,
        })

    geos.sort(key=lambda r: r["canadianUndergrad"], reverse=True)
    out = {
        "retrieved": date.today().isoformat(),
        "referenceYear": latest,
        "previousYear": prev,
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "geographies": geos,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "tuition-fees.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote tuition-fees.json ({len(geos)} geographies, ref {latest})")


def ingest_life():
    meta = TABLES["life"]
    gen = download_csv_rows(meta["url"], meta["pid"])
    fields = next(gen)
    print(f"[life] columns: {fields}")

    age_col = next((c for c in fields if "age group" in c.lower()), "Age group")
    sex_col = next((c for c in fields if c.lower() in ("sex", "gender")), "Sex")
    el_col = next((c for c in fields if "element" in c.lower()), fields[5] if len(fields) > 5 else "Element")

    by_year: dict[str, dict[str, dict[str, float]]] = defaultdict(lambda: defaultdict(dict))
    sample_ages = set()
    sample_el = set()

    for row in gen:
        el = (row.get(el_col) or "").strip()
        age = (row.get(age_col) or "").strip()
        if len(sample_el) < 8:
            sample_el.add(el)
        if len(sample_ages) < 8:
            sample_ages.add(age)
        if not el.lower().startswith("life expectancy"):
            continue
        age_low = age.lower()
        if age_low in ("0 years", "at birth"):
            akey = "birth"
        elif age_low == "65 years":
            akey = "age65"
        else:
            continue

        sex = (row.get(sex_col) or "").strip().lower()
        if "both" in sex or "total" in sex:
            skey = "both"
        elif "female" in sex or "women" in sex:
            skey = "female"
        elif "male" in sex or "men" in sex:
            skey = "male"
        else:
            continue

        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        ref = (row.get("REF_DATE") or "").strip()
        geo = (row.get("GEO") or "").strip()
        by_year[ref][geo][f"{akey}_{skey}"] = round(val, 2)

    print(f"[life] sample el={sorted(sample_el)} ages={sorted(sample_ages)}")
    years = sorted(by_year.keys())
    latest = years[-1] if years else ""

    geos = []
    for geo, m in sorted(by_year.get(latest, {}).items()):
        if "birth_both" not in m:
            continue
        geos.append({
            "geo": geo,
            "atBirthBoth": m.get("birth_both"),
            "atBirthFemale": m.get("birth_female"),
            "atBirthMale": m.get("birth_male"),
            "atAge65Both": m.get("age65_both"),
            "atAge65Female": m.get("age65_female"),
            "atAge65Male": m.get("age65_male"),
        })

    geos.sort(key=lambda r: r["atBirthBoth"] or 0, reverse=True)
    out = {
        "retrieved": date.today().isoformat(),
        "referencePeriod": latest,
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "geographies": geos,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "life-expectancy.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote life-expectancy.json ({len(geos)} geographies, ref {latest})")


def main():
    parser = argparse.ArgumentParser(description="Ingest NHPI, household spending, tuition, and life expectancy.")
    parser.add_argument("--dataset", choices=["all", "nhpi", "spending", "tuition", "life"], default="all")
    args = parser.parse_args()

    runners = {
        "nhpi": ingest_nhpi,
        "spending": ingest_spending,
        "tuition": ingest_tuition,
        "life": ingest_life,
    }
    targets = list(runners.keys()) if args.dataset == "all" else [args.dataset]
    for name in targets:
        runners[name]()


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
