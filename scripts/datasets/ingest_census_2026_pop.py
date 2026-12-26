#!/usr/bin/env python3
"""
Embargo-day ingestion script for the 2026 Canadian Census Population & Dwelling Counts.

When Statistics Canada publishes the 2026 Census Population & Dwelling Counts CSV ZIP
(early 2027, 8:30 AM ET), run this script with the published StatCan PID (8-digit table ID)
or a local CSV path to generate `src/data/statcan/census-2026-population.json`:

  python3 scripts/datasets/ingest_census_2026_pop.py --pid 98100002
  # or from a downloaded CSV:
  python3 scripts/datasets/ingest_census_2026_pop.py --csv /path/to/census2026.csv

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
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_PATH = ROOT / "src" / "data" / "statcan" / "census-2026-population.json"
UA = {"User-Agent": "CanadianDataInsights/1.0 (+https://canadiandatainsights.com)"}


def parse_float(v: str | None) -> float | None:
    if not v:
        return None
    try:
        return float(v.replace(",", "").strip())
    except ValueError:
        return None


def iter_rows_from_pid(pid: str):
    url = f"https://www150.statcan.gc.ca/n1/tbl/csv/{pid}-eng.zip"
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=180) as resp:
        raw = resp.read()
    with zipfile.ZipFile(io.BytesIO(raw)) as zf:
        csv_name = f"{pid}.csv"
        if csv_name not in zf.namelist():
            csv_name = [n for n in zf.namelist() if n.endswith(".csv") and "MetaData" not in n][0]
        with zf.open(csv_name) as f:
            reader = csv.DictReader(io.TextIOWrapper(f, encoding="utf-8-sig", newline=""))
            yield reader.fieldnames or []
            for row in reader:
                yield row


def iter_rows_from_csv(path: Path):
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        yield reader.fieldnames or []
        for row in reader:
            yield row


def main():
    parser = argparse.ArgumentParser(description="Ingest 2026 Census Population & Dwelling Counts.")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--pid", help="8-digit StatCan table PID (e.g. 98100002)")
    group.add_argument("--csv", type=Path, help="Local path to downloaded StatCan 2026 Census CSV")
    args = parser.parse_args()

    gen = iter_rows_from_pid(args.pid) if args.pid else iter_rows_from_csv(args.csv)
    fields = next(gen)
    print(f"[census2026] columns: {fields}")

    pop26_col = next((c for c in fields if "population, 2026" in c.lower()), None)
    pop21_col = next((c for c in fields if "population, 2021" in c.lower()), None)
    pct_col = next((c for c in fields if "percentage change" in c.lower()), None)
    dwell_col = next((c for c in fields if "total private dwellings, 2026" in c.lower()), None)

    records = []
    for row in gen:
        geo = (row.get("GEO") or row.get("Geographic name") or "").strip()
        dguid = (row.get("DGUID") or "").strip()
        if not geo:
            continue

        if pop26_col:
            pop26 = parse_float(row.get(pop26_col))
            pop21 = parse_float(row.get(pop21_col)) if pop21_col else None
            pct = parse_float(row.get(pct_col)) if pct_col else None
            dwell = parse_float(row.get(dwell_col)) if dwell_col else None
            if pop26 is None:
                continue
            if pct is None and pop21 and pop21 > 0:
                pct = round(((pop26 - pop21) / pop21) * 100, 1)
            records.append({
                "geo": geo,
                "dguid": dguid,
                "pop2026": int(round(pop26)),
                "pop2021": int(round(pop21)) if pop21 is not None else None,
                "changePct": round(pct, 1) if pct is not None else None,
                "dwellings2026": int(round(dwell)) if dwell is not None else None,
            })

    records.sort(key=lambda r: r["pop2026"], reverse=True)
    out = {
        "retrieved": date.today().isoformat(),
        "censusYear": "2026",
        "sourcePid": args.pid or str(args.csv.name),
        "geographies": records,
    }
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {OUT_PATH} ({len(records)} geographies)")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
