#!/usr/bin/env python3
"""
Ingest official Statistics Canada quarterly population & Non-Permanent Residents tables:
  1. Quarterly Population Estimates by province & territory (Table 17-10-0009-01)
  2. Estimates of Non-Permanent Residents by type, quarterly (Table 17-10-0121-01)

Outputs: src/data/statcan/population-npr.json
Zero third-party dependencies (Python 3.10+ stdlib only).
"""

from __future__ import annotations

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
OUT_PATH = ROOT / "src" / "data" / "statcan" / "population-npr.json"
UA = {"User-Agent": "CanadianDataInsights/1.0 (+https://canadiandatainsights.com)"}


def download_csv_rows(pid: str):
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


def parse_float(v: str | None) -> float | None:
    if not v:
        return None
    try:
        return float(v)
    except ValueError:
        return None


def ingest_quarterly_pop() -> dict:
    gen = download_csv_rows("17100009")
    fields = next(gen)
    print(f"[qpop] columns: {fields}")

    by_geo: dict[str, dict[str, int]] = defaultdict(dict)
    for row in gen:
        ref = (row.get("REF_DATE") or "").strip()
        if not ref or ref < "2019-01":
            continue
        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        geo = (row.get("GEO") or "").strip()
        by_geo[geo][ref] = int(round(val))

    quarters = sorted({q for g in by_geo.values() for q in g})
    latest_q = quarters[-1] if quarters else ""
    prev_q = quarters[-2] if len(quarters) >= 2 else ""
    yago_q = f"{int(latest_q[:4]) - 1}{latest_q[4:]}" if latest_q else ""

    rows = []
    for geo, qmap in sorted(by_geo.items()):
        cur = qmap.get(latest_q)
        if cur is None:
            continue
        prev = qmap.get(prev_q)
        yago = qmap.get(yago_q)
        qoq = round(((cur - prev) / prev) * 100, 2) if prev and prev > 0 else None
        yoy = round(((cur - yago) / yago) * 100, 2) if yago and yago > 0 else None
        yoy_change = (cur - yago) if yago is not None else None
        rows.append({
            "geo": geo,
            "population": cur,
            "qoqPct": qoq,
            "yoyPct": yoy,
            "yoyChange": yoy_change,
        })

    rows.sort(key=lambda r: r["population"], reverse=True)
    ca_hist = [
        {"quarter": q, "population": by_geo["Canada"][q]}
        for q in sorted(by_geo.get("Canada", {}).keys())[-20:]
    ]
    return {
        "tableId": "17-10-0009-01",
        "sourceUrl": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000901",
        "latestQuarter": latest_q,
        "previousQuarter": prev_q,
        "yearAgoQuarter": yago_q,
        "geographies": rows,
        "canadaHistory": ca_hist,
    }


def ingest_npr() -> dict:
    gen = download_csv_rows("17100121")
    fields = next(gen)
    print(f"[npr] columns: {fields}")

    type_col = next((c for c in fields if "non-permanent" in c.lower() or "type" in c.lower()), fields[3])
    by_geo: dict[str, dict[str, dict[str, int]]] = defaultdict(lambda: defaultdict(dict))
    sample_types = set()

    for row in gen:
        ref = (row.get("REF_DATE") or "").strip()
        if not ref or ref < "2021-01":
            continue
        t = (row.get(type_col) or "").strip()
        if len(sample_types) < 12:
            sample_types.add(t)
        t_low = t.lower()
        if t_low == "total, non-permanent residents":
            k = "total"
        elif "asylum" in t_low:
            k = "asylumClaimants"
        elif "work permit holders only" in t_low:
            k = "workOnly"
        elif "study permit holders only" in t_low:
            k = "studyOnly"
        elif "work and study permit" in t_low:
            k = "workAndStudy"
        else:
            continue

        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        geo = (row.get("GEO") or "").strip()
        by_geo[geo][ref][k] = int(round(val))

    print(f"[npr] sample types: {sorted(sample_types)}")
    quarters = sorted({q for g in by_geo.values() for q in g if "total" in g[q]})
    latest_q = quarters[-1] if quarters else ""
    prev_q = quarters[-2] if len(quarters) >= 2 else ""
    yago_q = f"{int(latest_q[:4]) - 1}{latest_q[4:]}" if latest_q else ""

    rows = []
    for geo, qmap in sorted(by_geo.items()):
        cur_m = qmap.get(latest_q, {})
        cur = cur_m.get("total")
        if cur is None:
            continue
        prev = qmap.get(prev_q, {}).get("total")
        yago = qmap.get(yago_q, {}).get("total")
        qoq = round(((cur - prev) / prev) * 100, 1) if prev and prev > 0 else None
        yoy = round(((cur - yago) / yago) * 100, 1) if yago and yago > 0 else None
        rows.append({
            "geo": geo,
            "total": cur,
            "workOnly": cur_m.get("workOnly"),
            "studyOnly": cur_m.get("studyOnly"),
            "workAndStudy": cur_m.get("workAndStudy"),
            "asylumClaimants": cur_m.get("asylumClaimants"),
            "qoqPct": qoq,
            "yoyPct": yoy,
            "yoyChange": (cur - yago) if yago is not None else None,
        })

    rows.sort(key=lambda r: r["total"], reverse=True)
    ca_hist = [
        {"quarter": q, "total": by_geo["Canada"][q]["total"]}
        for q in sorted(by_geo.get("Canada", {}).keys())[-16:]
        if "total" in by_geo["Canada"][q]
    ]
    return {
        "tableId": "17-10-0121-01",
        "sourceUrl": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710012101",
        "latestQuarter": latest_q,
        "yearAgoQuarter": yago_q,
        "geographies": rows,
        "canadaHistory": ca_hist,
    }


def main():
    qpop = ingest_quarterly_pop()
    npr = ingest_npr()

    # Attach NPR share of total population for matching geographies
    pop_map = {r["geo"]: r["population"] for r in qpop["geographies"]}
    for r in npr["geographies"]:
        pop = pop_map.get(r["geo"])
        r["pctOfPopulation"] = round((r["total"] / pop) * 100, 2) if pop and pop > 0 else None

    out = {
        "retrieved": date.today().isoformat(),
        "quarterlyPopulation": qpop,
        "nonPermanentResidents": npr,
    }
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(
        f"Wrote population-npr.json: pop_q={qpop['latestQuarter']} ({len(qpop['geographies'])} geos), "
        f"npr_q={npr['latestQuarter']} ({len(npr['geographies'])} geos)"
    )


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
