#!/usr/bin/env python3
"""
Ingest official Statistics Canada CSV ZIP tables for:
  1. Interprovincial migration by origin & destination, quarterly (Table 17-10-0045-01)
     -> src/data/statcan/interprovincial-migration.json
  2. Monthly average retail prices for gasoline & diesel by city (Table 18-10-0001-01)
     -> src/data/statcan/gas-prices.json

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
    "migration": {
        "pid": "17100045",
        "table_id": "17-10-0045-01",
        "title": "Estimates of interprovincial migrants by province or territory of origin and destination, quarterly",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/17100045-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710004501",
    },
    "gas": {
        "pid": "18100001",
        "table_id": "18-10-0001-01",
        "title": "Monthly average retail prices for gasoline and fuel oil, by geography",
        "url": "https://www150.statcan.gc.ca/n1/tbl/csv/18100001-eng.zip",
        "source_url": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000101",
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


def clean_prov(label: str) -> str:
    s = label.strip()
    for prefix in ("Geography, province of origin: ", "Province of origin: "):
        if s.startswith(prefix):
            s = s[len(prefix):]
    # StatCan 17-10-0045-01 often formats origin/dest like "Ontario, origin" or "Ontario"
    s = s.replace(", province of origin", "").replace(", province of destination", "")
    s = s.replace(", origin", "").replace(", destination", "").strip()
    return s


def ingest_migration():
    meta = TABLES["migration"]
    gen = download_csv_rows(meta["url"], meta["pid"])
    fields = next(gen)
    print(f"[migration] columns: {fields}")

    # Find origin and destination columns
    orig_col = next((c for c in fields if "origin" in c.lower()), "GEO")
    dest_col = next((c for c in fields if "destination" in c.lower()), None)
    if dest_col is None:
        # Sometimes GEO is origin and the 4th column is destination
        dest_col = fields[3] if len(fields) > 3 else "GEO"
    print(f"[migration] orig_col={orig_col!r} dest_col={dest_col!r}")

    # Store flows[ref_date][(origin, dest)] = count
    flows: dict[str, dict[tuple[str, str], int]] = defaultdict(dict)
    for row in gen:
        ref = (row.get("REF_DATE") or "").strip()
        if not ref or ref < "2018-01":
            continue
        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        orig = clean_prov(row.get(orig_col) or "")
        dest = clean_prov(row.get(dest_col) or "")
        if not orig or not dest or orig == dest:
            continue
        if "canada" in orig.lower() or "canada" in dest.lower():
            continue
        flows[ref][(orig, dest)] = int(round(val))

    quarters = sorted(flows.keys())
    if not quarters:
        raise RuntimeError("No interprovincial migration rows parsed")

    latest_q = quarters[-1]
    last_4_q = quarters[-4:] if len(quarters) >= 4 else quarters
    prev_4_q = quarters[-8:-4] if len(quarters) >= 8 else []

    provinces = sorted({p for q in last_4_q for pair in flows[q] for p in pair})

    def aggregate(q_list: list[str]):
        in_map: dict[str, int] = defaultdict(int)
        out_map: dict[str, int] = defaultdict(int)
        pair_map: dict[tuple[str, str], int] = defaultdict(int)
        for q in q_list:
            for (orig, dest), count in flows[q].items():
                out_map[orig] += count
                in_map[dest] += count
                pair_map[(orig, dest)] += count
        return in_map, out_map, pair_map

    in_12m, out_12m, pair_12m = aggregate(last_4_q)
    in_prev, out_prev, _ = aggregate(prev_4_q) if prev_4_q else ({}, {}, {})
    in_q, out_q, _ = aggregate([latest_q])

    province_summary = []
    for p in provinces:
        inc = in_12m.get(p, 0)
        outc = out_12m.get(p, 0)
        net = inc - outc
        prev_net = (in_prev.get(p, 0) - out_prev.get(p, 0)) if prev_4_q else None
        q_net = in_q.get(p, 0) - out_q.get(p, 0)

        # Top destinations people from p moved to, and top origins moving into p
        top_out = sorted(
            [(dest, cnt) for (orig, dest), cnt in pair_12m.items() if orig == p],
            key=lambda x: x[1],
            reverse=True,
        )[:5]
        top_in = sorted(
            [(orig, cnt) for (orig, dest), cnt in pair_12m.items() if dest == p],
            key=lambda x: x[1],
            reverse=True,
        )[:5]

        province_summary.append({
            "province": p,
            "inMigrants12m": inc,
            "outMigrants12m": outc,
            "net12m": net,
            "prevNet12m": prev_net,
            "netLatestQuarter": q_net,
            "topOrigins": [{"province": o, "count": c} for o, c in top_in],
            "topDestinations": [{"province": d, "count": c} for d, c in top_out],
        })

    province_summary.sort(key=lambda r: r["net12m"], reverse=True)

    # Top gross corridors & net bilateral corridors (rolling 12 months)
    corridors = []
    seen_pairs = set()
    for (a, b), ab in pair_12m.items():
        key = tuple(sorted((a, b)))
        if key in seen_pairs:
            continue
        seen_pairs.add(key)
        ba = pair_12m.get((b, a), 0)
        if ab >= ba:
            corridors.append({
                "origin": a,
                "destination": b,
                "movedToDest": ab,
                "movedToOrigin": ba,
                "netFlow": ab - ba,
            })
        else:
            corridors.append({
                "origin": b,
                "destination": a,
                "movedToDest": ba,
                "movedToOrigin": ab,
                "netFlow": ba - ab,
            })
    corridors.sort(key=lambda c: c["netFlow"], reverse=True)

    out = {
        "retrieved": date.today().isoformat(),
        "latestQuarter": latest_q,
        "rollingQuarters": last_4_q,
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "provinces": province_summary,
        "topCorridors": corridors[:25],
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "interprovincial-migration.json").write_text(
        json.dumps(out, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Wrote interprovincial-migration.json ({len(province_summary)} provinces, latest {latest_q})")


def ingest_gas():
    meta = TABLES["gas"]
    gen = download_csv_rows(meta["url"], meta["pid"])
    fields = next(gen)
    print(f"[gas] columns: {fields}")

    fuel_col = next((c for c in fields if "type of fuel" in c.lower()), "Type of fuel")

    # fuel_key -> geo -> ref_month -> cents_per_litre
    data: dict[str, dict[str, dict[str, float]]] = defaultdict(lambda: defaultdict(dict))
    sample_fuels = set()

    for row in gen:
        ref = (row.get("REF_DATE") or "").strip()
        if not ref or ref < "2023-01":
            continue
        fuel = (row.get(fuel_col) or "").strip()
        if len(sample_fuels) < 12:
            sample_fuels.add(fuel)
        f_low = fuel.lower()
        if f_low == "regular unleaded gasoline at self service filling stations":
            fkey = "regular"
        elif f_low == "premium unleaded gasoline at self service filling stations":
            fkey = "premium"
        elif f_low == "diesel fuel at self service filling stations":
            fkey = "diesel"
        else:
            continue

        val = parse_float(row.get("VALUE"))
        if val is None:
            continue
        geo = (row.get("GEO") or "").strip()
        data[fkey][geo][ref] = round(val, 1)

    print(f"[gas] sample fuels={sorted(sample_fuels)}")
    all_months = sorted({m for gmap in data["regular"].values() for m in gmap})
    if not all_months:
        raise RuntimeError("No regular gasoline rows parsed")

    latest_month = all_months[-1]
    prev_month = all_months[-2] if len(all_months) >= 2 else None
    year_ago_month = f"{int(latest_month[:4]) - 1}{latest_month[4:]}"

    cities = []
    for geo, reg_map in sorted(data["regular"].items()):
        cur = reg_map.get(latest_month)
        if cur is None:
            continue
        prev = reg_map.get(prev_month) if prev_month else None
        yago = reg_map.get(year_ago_month)
        mom_pct = round(((cur - prev) / prev) * 100, 1) if prev and prev > 0 else None
        yoy_pct = round(((cur - yago) / yago) * 100, 1) if yago and yago > 0 else None
        prem = data["premium"].get(geo, {}).get(latest_month)
        diesel = data["diesel"].get(geo, {}).get(latest_month)

        recent_months = sorted(reg_map.keys())[-13:]
        history = [{"month": m, "regular": reg_map[m]} for m in recent_months]

        cities.append({
            "geo": geo,
            "regular": cur,
            "premium": prem,
            "diesel": diesel,
            "momPct": mom_pct,
            "yoyPct": yoy_pct,
            "prevRegular": prev,
            "yearAgoRegular": yago,
            "history": history,
        })

    cities.sort(key=lambda c: c["regular"], reverse=True)
    avg_regular = round(sum(c["regular"] for c in cities) / len(cities), 1) if cities else None

    out = {
        "retrieved": date.today().isoformat(),
        "referenceMonth": latest_month,
        "previousMonth": prev_month,
        "yearAgoMonth": year_ago_month,
        "unit": "cents per litre",
        "tableId": meta["table_id"],
        "title": meta["title"],
        "sourceUrl": meta["source_url"],
        "cityAverageRegular": avg_regular,
        "cities": cities,
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "gas-prices.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote gas-prices.json ({len(cities)} cities, ref {latest_month}, avg {avg_regular} c/L)")


def main():
    parser = argparse.ArgumentParser(description="Ingest StatCan migration & gas price tables.")
    parser.add_argument("--dataset", choices=["all", "migration", "gas"], default="all")
    args = parser.parse_args()

    runners = {"migration": ingest_migration, "gas": ingest_gas}
    targets = list(runners.keys()) if args.dataset == "all" else [args.dataset]
    for name in targets:
        runners[name]()


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
