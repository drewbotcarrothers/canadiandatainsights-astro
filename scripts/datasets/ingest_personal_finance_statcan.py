#!/usr/bin/env python3
"""
Ingest official Statistics Canada CSV ZIP tables for Canadian Personal Finance & Salaries:
  1. Employee wages by occupation, annual (Table 14-10-0417-01) -> occupation-wages.json
  2. Assets and debts / Net worth by age group & province (Table 11-10-0016-01) -> net-worth-by-age.json
  3. Income of individuals by age group & province (Table 11-10-0239-01) -> income-by-age.json

Zero third-party dependencies (Python 3.10+ stdlib only).
"""

from __future__ import annotations

import argparse
import csv
import io
import json
import re
import sys
import urllib.request
import zipfile
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "src" / "data" / "statcan"

TABLES = {
    "wages": {
        "pid": "14100417",
        "table_id": "14-10-0417-01",
        "title": "Employee wages by occupation, annual",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/14100417-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410041701",
    },
    "networth": {
        "pid": "11100016",
        "table_id": "11-10-0016-01",
        "title": "Assets and debts held by economic family type, by age group, Canada, provinces and selected census metropolitan areas, Survey of Financial Security",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/11100016-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1110001601",
    },
    "income_age": {
        "pid": "11100239",
        "table_id": "11-10-0239-01",
        "title": "Income of individuals by age group, sex and income source, Canada, provinces and selected census metropolitan areas",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/11100239-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1110023901",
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


def slugify(text: str) -> str:
    s = re.sub(r"\s*\[[^\]]+\]\s*$", "", text).strip().lower()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s


def ingest_wages():
    meta = TABLES["wages"]
    gen = download_csv_rows(meta["url"], meta["pid"])
    fields = next(gen)
    print(f"[wages] columns: {fields}")

    # Find latest year first while accumulating matching rows
    # Keep: Type of work == 'Both full- and part-time employees', Gender/Sex == Total/Both, Age group == '15 years and over'
    # Wages == 'Median hourly wage rate' or 'Average hourly wage rate'
    by_year: dict[str, dict[str, dict[str, dict[str, float]]]] = {}
    occ_col = next((c for c in fields if "occupation" in c.lower()), "National Occupational Classification (NOC)")
    wage_col = next((c for c in fields if c.lower() == "wages"), "Wages")
    work_col = next((c for c in fields if "type of work" in c.lower()), "Type of work")
    gender_col = next((c for c in fields if c.lower() in ("gender", "sex")), "Gender")
    age_col = next((c for c in fields if "age group" in c.lower()), "Age group")

    sample_wages = set()
    sample_work = set()
    for row in gen:
        w = (row.get(wage_col) or "").strip()
        wk = (row.get(work_col) or "").strip()
        if len(sample_wages) < 10:
            sample_wages.add(w)
        if len(sample_work) < 10:
            sample_work.add(wk)

        w_low = w.lower()
        if w_low == "median hourly wage rate":
            metric = "medianHourly"
        elif w_low == "average hourly wage rate":
            metric = "avgHourly"
        elif w_low == "median weekly wage rate":
            metric = "medianWeekly"
        elif w_low == "average weekly wage rate":
            metric = "avgWeekly"
        else:
            continue

        wk_low = wk.lower()
        if wk_low and "both full" not in wk_low and wk_low != "all employees":
            continue

        g_low = (row.get(gender_col) or "").strip().lower()
        if g_low and "total" not in g_low and "both" not in g_low:
            continue

        a_low = (row.get(age_col) or "").strip().lower()
        if a_low and "15 years and over" not in a_low and a_low not in ("all ages", "total"):
            continue

        val = parse_float(row.get("VALUE"))
        if val is None:
            continue

        ref = (row.get("REF_DATE") or "").strip()[:4]
        geo = (row.get("GEO") or "").strip()
        occ = (row.get(occ_col) or "").strip()
        if not ref or not geo or not occ:
            continue

        by_year.setdefault(ref, {}).setdefault(occ, {}).setdefault(geo, {})[metric] = round(val, 2)

    print(f"[wages] sample wages={sorted(sample_wages)} work={sorted(sample_work)}")
    years = sorted(by_year.keys())
    latest = years[-1] if years else ""
    prev = years[-2] if len(years) >= 2 else ""

    occupations = []
    for occ, geo_map in sorted(by_year.get(latest, {}).items()):
        ca = geo_map.get("Canada")
        if not ca or ("medianHourly" not in ca and "avgHourly" not in ca):
            continue
        m_noc = re.search(r"\[([^\]]+)\]\s*$", occ)
        noc_code = m_noc.group(1) if m_noc else ""
        clean_name = re.sub(r"\s*\[[^\]]+\]\s*$", "", occ).strip()
        prev_ca = by_year.get(prev, {}).get(occ, {}).get("Canada", {})
        cur_med = ca.get("medianHourly")
        prev_med = prev_ca.get("medianHourly")
        yoy = round(((cur_med - prev_med) / prev_med) * 100, 1) if cur_med and prev_med and prev_med > 0 else None

        provinces = {}
        for geo, metrics in sorted(geo_map.items()):
            if geo == "Canada":
                continue
            provinces[geo] = {
                "medianHourly": metrics.get("medianHourly"),
                "avgHourly": metrics.get("avgHourly"),
            }

        occupations.append({
            "slug": slugify(clean_name),
            "name": clean_name,
            "noc": noc_code,
            "canada": {
                "medianHourly": cur_med,
                "avgHourly": ca.get("avgHourly"),
                "medianWeekly": ca.get("medianWeekly"),
                "avgWeekly": ca.get("avgWeekly"),
                "yoyMedianPct": yoy,
            },
            "provinces": provinces,
        })

    occupations.sort(key=lambda o: (o["canada"]["medianHourly"] or 0), reverse=True)
    out = {
        "retrieved": date.today().isoformat(),
        "referenceYear": latest,
        "previousYear": prev,
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "occupations": occupations,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "occupation-wages.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote occupation-wages.json ({len(occupations)} occupations, ref {latest})")


def ingest_networth():
    meta = TABLES["networth"]
    gen = download_csv_rows(meta["url"], meta["pid"])
    fields = next(gen)
    print(f"[networth] columns: {fields}")

    fam_col = next((c for c in fields if "family" in c.lower()), "Economic family type")
    age_col = next((c for c in fields if "age" in c.lower()), "Age group")
    asset_col = next((c for c in fields if "asset" in c.lower() or "debt" in c.lower()), "Assets and debts")
    stat_col = next((c for c in fields if "statistic" in c.lower()), "Statistics")
    conf_col = next((c for c in fields if "confidence" in c.lower()), "Confidence intervals")

    wanted_items = {
        "net worth (assets less debts)": "netWorth",
        "total assets": "totalAssets",
        "total debt": "totalDebt",
        "principal residence": "principalResidence",
        "mortgage on principal residence": "mortgage",
        "tax free saving accounts (tfsa)": "tfsa",
        "registered retirement savings plans (rrsps), registered retirement income funds (rrifs), locked-in retirement accounts (liras) and other": "rrsp",
    }
    wanted_stats = {
        "median value for those holding asset or debt": "median",
        "median": "median",
        "average value for those holding asset or debt": "average",
        "average": "average",
        "percentage holding asset or debt": "pctHolding",
    }

    by_year: dict[str, dict[str, dict[str, dict[str, dict[str, float]]]]] = {}
    sample_fam = set()
    sample_stats = set()
    sample_assets = set()

    for row in gen:
        fam = (row.get(fam_col) or "").strip()
        stat = (row.get(stat_col) or "").strip()
        asset = (row.get(asset_col) or "").strip()
        if len(sample_fam) < 8:
            sample_fam.add(fam)
        if len(sample_stats) < 10:
            sample_stats.add(stat)
        if len(sample_assets) < 15:
            sample_assets.add(asset)

        if fam.lower() not in (
            "economic families and persons not in an economic family",
            "all family units",
            "total",
            "",
        ):
            continue
        conf = (row.get(conf_col) or "").strip().lower()
        if conf and conf != "estimate":
            continue

        a_low = asset.lower()
        if "net worth" in a_low:
            item_key = "netWorth"
        elif a_low == "total assets":
            item_key = "totalAssets"
        elif a_low in ("total debt", "total debts"):
            item_key = "totalDebt"
        elif a_low == "principal residence":
            item_key = "principalResidence"
        elif "mortgage on principal residence" in a_low:
            item_key = "mortgage"
        elif "tfsa" in a_low:
            item_key = "tfsa"
        elif "rrsp" in a_low:
            item_key = "rrsp"
        else:
            continue
        stat_key = wanted_stats.get(stat.lower())
        if not stat_key:
            continue

        val = parse_float(row.get("VALUE"))
        if val is None:
            continue

        scalar = (row.get("SCALAR_FACTOR") or "").strip().lower()
        if stat_key in ("median", "average"):
            if scalar == "thousands":
                val *= 1000
            elif scalar == "millions":
                val *= 1_000_000
            val = round(val)
        else:
            val = round(val, 1)

        ref = (row.get("REF_DATE") or "").strip()[:4]
        geo = (row.get("GEO") or "").strip()
        age = (row.get(age_col) or "").strip()
        by_year.setdefault(ref, {}).setdefault(geo, {}).setdefault(age, {}).setdefault(item_key, {})[stat_key] = val

    print(f"[networth] sample fam={sorted(sample_fam)}")
    print(f"[networth] sample stats={sorted(sample_stats)}")
    print(f"[networth] sample assets={sorted(sample_assets)}")

    years = sorted(by_year.keys())
    latest = years[-1] if years else ""
    geos_out = []
    for geo, age_map in sorted(by_year.get(latest, {}).items()):
        ages = []
        for age_label, metrics in age_map.items():
            if "netWorth" not in metrics:
                continue
            ages.append({
                "ageGroup": age_label,
                "netWorthMedian": metrics.get("netWorth", {}).get("median"),
                "netWorthAverage": metrics.get("netWorth", {}).get("average"),
                "assetsMedian": metrics.get("totalAssets", {}).get("median"),
                "debtMedian": metrics.get("totalDebt", {}).get("median"),
                "homeMedian": metrics.get("principalResidence", {}).get("median"),
                "mortgageMedian": metrics.get("mortgage", {}).get("median"),
                "tfsaMedian": metrics.get("tfsa", {}).get("median"),
                "rrspMedian": metrics.get("rrsp", {}).get("median"),
            })
        if ages:
            geos_out.append({"geo": geo, "ageGroups": ages})

    out = {
        "retrieved": date.today().isoformat(),
        "referenceYear": latest,
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "geographies": geos_out,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "net-worth-by-age.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote net-worth-by-age.json ({len(geos_out)} geographies, ref {latest})")


def ingest_income_age():
    meta = TABLES["income_age"]
    gen = download_csv_rows(meta["url"], meta["pid"])
    fields = next(gen)
    print(f"[income_age] columns: {fields}")

    age_col = next((c for c in fields if "age" in c.lower()), "Age group")
    sex_col = next((c for c in fields if c.lower() in ("sex", "gender")), "Sex")
    src_col = next((c for c in fields if "income source" in c.lower()), "Income source")
    stat_col = next((c for c in fields if "statistic" in c.lower()), "Statistics")

    wanted_sources = {
        "total income": "totalIncome",
        "after-tax income": "afterTaxIncome",
        "employment income": "employmentIncome",
    }
    wanted_stats = {
        "median income (excluding zeros)": "median",
        "average income (excluding zeros)": "average",
        "number of persons": "count",
    }

    by_year: dict[str, dict[str, dict[str, dict[str, dict[str, float]]]]] = {}
    sample_stats = set()
    sample_sources = set()

    for row in gen:
        sex = (row.get(sex_col) or "").strip().lower()
        if sex and sex not in ("both sexes", "total - gender", "total"):
            continue
        src = (row.get(src_col) or "").strip()
        stat = (row.get(stat_col) or "").strip()
        if len(sample_stats) < 10:
            sample_stats.add(stat)
        if len(sample_sources) < 10:
            sample_sources.add(src)

        src_key = wanted_sources.get(src.lower())
        stat_key = wanted_stats.get(stat.lower())
        if not src_key or not stat_key:
            continue

        val = parse_float(row.get("VALUE"))
        if val is None:
            continue

        ref = (row.get("REF_DATE") or "").strip()[:4]
        geo = (row.get("GEO") or "").strip()
        age = (row.get(age_col) or "").strip()
        by_year.setdefault(ref, {}).setdefault(geo, {}).setdefault(age, {}).setdefault(src_key, {})[stat_key] = round(val)

    print(f"[income_age] sample stats={sorted(sample_stats)} sources={sorted(sample_sources)}")
    years = sorted(by_year.keys())
    latest = years[-1] if years else ""

    geos_out = []
    for geo, age_map in sorted(by_year.get(latest, {}).items()):
        ages = []
        for age_label, metrics in age_map.items():
            if "totalIncome" not in metrics:
                continue
            ages.append({
                "ageGroup": age_label,
                "totalMedian": metrics.get("totalIncome", {}).get("median"),
                "totalAverage": metrics.get("totalIncome", {}).get("average"),
                "afterTaxMedian": metrics.get("afterTaxIncome", {}).get("median"),
                "afterTaxAverage": metrics.get("afterTaxIncome", {}).get("average"),
                "employmentMedian": metrics.get("employmentIncome", {}).get("median"),
                "employmentAverage": metrics.get("employmentIncome", {}).get("average"),
            })
        if ages:
            geos_out.append({"geo": geo, "ageGroups": ages})

    out = {
        "retrieved": date.today().isoformat(),
        "referenceYear": latest,
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "geographies": geos_out,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "income-by-age.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote income-by-age.json ({len(geos_out)} geographies, ref {latest})")


def main():
    parser = argparse.ArgumentParser(description="Ingest StatCan wages, net worth, and income-by-age tables.")
    parser.add_argument("--dataset", choices=["all", "wages", "networth", "income_age"], default="all")
    args = parser.parse_args()

    runners = {
        "wages": ingest_wages,
        "networth": ingest_networth,
        "income_age": ingest_income_age,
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
