#!/usr/bin/env python3
"""
Ingest official Statistics Canada CSV ZIP tables for Phase 3 datasets:
  1. Annual Population Estimates by CMA & Province (Table 17-10-0148-01 / 17-10-0009-01)
  2. Crime Severity Index by CMA (Table 35-10-0026-01)
  3. CMHC Average Rents by Bedroom Type & CMA (Table 34-10-0133-01)

Zero third-party dependencies (Python 3.10+ stdlib only).
Outputs clean JSON files under src/data/statcan/:
  - population-estimates.json
  - crime-severity-index.json
  - cmhc-rents.json

Usage:
  python3 scripts/datasets/ingest_phase3_statcan.py --dataset all
"""

from __future__ import annotations

import argparse
import csv
import io
import json
import sys
import urllib.request
import zipfile
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "src" / "data" / "statcan"

TABLES = {
    "population": {
        "pid": "17100148",
        "table_id": "17-10-0148-01",
        "title": "Population estimates, July 1, by census metropolitan area and census agglomeration, 2021 boundaries",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/17100148-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710014801",
    },
    "crime": {
        "pid": "35100026",
        "table_id": "35-10-0026-01",
        "title": "Crime severity index and weighted clearance rates, Canada, provinces, territories and Census Metropolitan Areas",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/35100026-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510002601",
    },
    "rents": {
        "pid": "34100133",
        "table_id": "34-10-0133-01",
        "title": "Canada Mortgage and Housing Corporation, average rents for areas with a population of 10,000 and over",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/34100133-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3410013301",
    },
}


def download_csv_rows(zip_url: str, pid: str):
    req = urllib.request.Request(
        zip_url,
        headers={"User-Agent": "CanadianDataInsights/1.0 (+https://canadiandatainsights.com)"},
    )
    with urllib.request.urlopen(req, timeout=120) as resp:
        raw = resp.read()
    with zipfile.ZipFile(io.BytesIO(raw)) as zf:
        csv_name = f"{pid}.csv"
        if csv_name not in zf.namelist():
            csv_candidates = [n for n in zf.namelist() if n.endswith(".csv") and "MetaData" not in n]
            csv_name = csv_candidates[0]
        with zf.open(csv_name) as f:
            text_stream = io.TextIOWrapper(f, encoding="utf-8-sig", newline="")
            reader = csv.DictReader(text_stream)
            for row in reader:
                yield row


def parse_float(val: str | None) -> float | None:
    if not val:
        return None
    try:
        return float(val)
    except ValueError:
        return None


def ingest_population():
    meta = TABLES["population"]
    latest_by_geo: dict[str, dict[str, float]] = {}
    for row in download_csv_rows(meta["url"], meta["pid"]):
        gender = (row.get("Gender") or row.get("Sex") or "").strip().lower()
        if gender and gender not in ("total - gender", "both sexes", "total"):
            continue
        age = (row.get("Age group") or "").strip().lower()
        if age and age not in ("all ages", "total"):
            continue
        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        geo = row["GEO"].strip()
        ref = row["REF_DATE"].strip()[:4]
        # Keep the largest value if multiple total rows exist, or exact Total - gender
        prev_val = latest_by_geo.setdefault(geo, {}).get(ref)
        if prev_val is None or val > prev_val:
            latest_by_geo[geo][ref] = val

    all_years = sorted({y for yrs in latest_by_geo.values() for y in yrs})
    latest_year = all_years[-1] if all_years else ""
    prev_year = all_years[-2] if len(all_years) >= 2 else ""

    records = []
    for geo, yrs in sorted(latest_by_geo.items()):
        cur = yrs.get(latest_year)
        if cur is None:
            continue
        prev = yrs.get(prev_year)
        yoy = round(((cur - prev) / prev) * 100, 2) if prev and prev > 0 else None
        records.append({
            "geo": geo,
            "population": int(round(cur)),
            "previousPopulation": int(round(prev)) if prev is not None else None,
            "yoyPct": yoy,
        })

    records.sort(key=lambda r: r["population"], reverse=True)
    out = {
        "retrieved": date.today().isoformat(),
        "referenceYear": latest_year,
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "geographies": records,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "population-estimates.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote population-estimates.json ({len(records)} geographies, ref {latest_year})")


def ingest_crime():
    meta = TABLES["crime"]
    by_geo: dict[str, dict[str, dict[str, float]]] = {}
    wanted = {
        "Crime severity index": "csi",
        "Violent crime severity index": "violentCsi",
        "Non-violent crime severity index": "nonViolentCsi",
    }
    for row in download_csv_rows(meta["url"], meta["pid"]):
        stat = row.get("Statistics", "").strip()
        key = wanted.get(stat)
        if not key:
            continue
        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        geo = row["GEO"].strip()
        ref = row["REF_DATE"].strip()[:4]
        by_geo.setdefault(geo, {}).setdefault(ref, {})[key] = round(val, 2)

    all_years = sorted({y for yrs in by_geo.values() for y in yrs})
    latest_year = all_years[-1] if all_years else ""
    prev_year = all_years[-2] if len(all_years) >= 2 else ""

    records = []
    for geo, yrs in sorted(by_geo.items()):
        cur = yrs.get(latest_year)
        if not cur or "csi" not in cur:
            continue
        prev = yrs.get(prev_year, {})
        prev_csi = prev.get("csi")
        yoy = round(((cur["csi"] - prev_csi) / prev_csi) * 100, 1) if prev_csi and prev_csi > 0 else None
        records.append({
            "geo": geo,
            "csi": cur["csi"],
            "violentCsi": cur.get("violentCsi"),
            "nonViolentCsi": cur.get("nonViolentCsi"),
            "yoyPct": yoy,
        })

    records.sort(key=lambda r: r["csi"], reverse=True)
    out = {
        "retrieved": date.today().isoformat(),
        "referenceYear": latest_year,
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "geographies": records,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "crime-severity-index.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote crime-severity-index.json ({len(records)} geographies, ref {latest_year})")


def ingest_rents():
    meta = TABLES["rents"]
    unit_map = {
        "Bachelor units": "bachelor",
        "One bedroom units": "oneBed",
        "Two bedroom units": "twoBed",
        "Three bedroom units": "threeBed",
    }
    by_geo: dict[str, dict[str, dict[str, float]]] = {}
    for row in download_csv_rows(meta["url"], meta["pid"]):
        struct = row.get("Type of structure", "").strip()
        if struct != "Row and apartment structures of three units and over":
            continue
        unit_key = unit_map.get(row.get("Type of unit", "").strip())
        if not unit_key:
            continue
        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        geo = row["GEO"].strip()
        ref = row["REF_DATE"].strip()[:4]
        by_geo.setdefault(geo, {}).setdefault(ref, {})[unit_key] = round(val)

    all_years = sorted({y for yrs in by_geo.values() for y in yrs})
    latest_year = all_years[-1] if all_years else ""
    prev_year = all_years[-2] if len(all_years) >= 2 else ""

    records = []
    for geo, yrs in sorted(by_geo.items()):
        cur = yrs.get(latest_year)
        if not cur or ("twoBed" not in cur and "oneBed" not in cur):
            continue
        prev = yrs.get(prev_year, {})
        cur_2 = cur.get("twoBed")
        prev_2 = prev.get("twoBed")
        yoy_2 = round(((cur_2 - prev_2) / prev_2) * 100, 1) if cur_2 and prev_2 and prev_2 > 0 else None
        records.append({
            "geo": geo,
            "bachelor": cur.get("bachelor"),
            "oneBed": cur.get("oneBed"),
            "twoBed": cur_2,
            "threeBed": cur.get("threeBed"),
            "twoBedYoyPct": yoy_2,
        })

    records.sort(key=lambda r: r.get("twoBed") or 0, reverse=True)
    out = {
        "retrieved": date.today().isoformat(),
        "referenceYear": latest_year,
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "geographies": records,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "cmhc-rents.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote cmhc-rents.json ({len(records)} geographies, ref {latest_year})")


def main():
    parser = argparse.ArgumentParser(description="Ingest Phase 3 StatCan datasets.")
    parser.add_argument(
        "--dataset",
        choices=["all", "population", "crime", "rents"],
        default="all",
    )
    args = parser.parse_args()

    runners = {
        "population": ingest_population,
        "crime": ingest_crime,
        "rents": ingest_rents,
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
