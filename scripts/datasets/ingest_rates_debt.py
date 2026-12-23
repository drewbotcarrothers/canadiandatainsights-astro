#!/usr/bin/env python3
"""
Ingest official Bank of Canada Valet API interest rates & bond yields plus
Statistics Canada Household Debt-to-Income Ratio (Table 36-10-0639-01):
  - Policy Interest Rate (Target for the Overnight Rate): BoC V39079
  - 5-Year Government of Canada Benchmark Bond Yield: BoC BD.CDN.5YR.DQ.YLD
  - Prime Rate (Chartered Bank Administered): BoC V80691311
  - Household credit market debt to disposable income (seasonally adjusted): StatCan 36-10-0639-01

Outputs: src/data/statcan/rates-and-debt.json
Zero third-party dependencies (Python 3.10+ stdlib only).
"""

from __future__ import annotations

import csv
import io
import json
import sys
import urllib.request
import zipfile
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_PATH = ROOT / "src" / "data" / "statcan" / "rates-and-debt.json"

UA = {"User-Agent": "CanadianDataInsights/1.0 (+https://canadiandatainsights.com)"}


def fetch_json(url: str) -> dict:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))


def parse_float(v: str | None) -> float | None:
    if not v:
        return None
    try:
        return float(v)
    except ValueError:
        return None


def fetch_boc_series(series_id: str, recent: int = 120) -> list[dict]:
    url = f"https://www.bankofcanada.ca/valet/observations/{series_id}/json?recent={recent}"
    data = fetch_json(url)
    rows = []
    for obs in data.get("observations", []):
        d = obs.get("d")
        val_obj = obs.get(series_id)
        v = parse_float(val_obj.get("v") if isinstance(val_obj, dict) else None)
        if d and v is not None:
            rows.append({"date": d, "value": round(v, 2)})
    rows.sort(key=lambda x: x["date"])
    return rows


def fetch_household_debt() -> dict:
    url = "https://www150.statcan.gc.ca/n1/tbl/csv/38100238-eng.zip"
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=180) as resp:
        raw = resp.read()

    debt_ratio_series: list[dict] = []
    dsr_series: list[dict] = []
    sample_cats = set()

    with zipfile.ZipFile(io.BytesIO(raw)) as zf:
        csv_name = "38100238.csv"
        if csv_name not in zf.namelist():
            csv_name = [n for n in zf.namelist() if n.endswith(".csv") and "MetaData" not in n][0]
        with zf.open(csv_name) as f:
            reader = csv.DictReader(io.TextIOWrapper(f, encoding="utf-8-sig", newline=""))
            fields = reader.fieldnames or []
            print(f"[debt] columns: {fields}")
            cat_col = next((c for c in fields if "categories" in c.lower() or "indicator" in c.lower()), fields[3])
            for row in reader:
                if (row.get("GEO") or "").strip() != "Canada":
                    continue
                cat = (row.get(cat_col) or "").strip()
                if len(sample_cats) < 20:
                    sample_cats.add(cat)
                c_low = cat.lower()
                val = parse_float(row.get("VALUE"))
                ref = (row.get("REF_DATE") or "").strip()
                if val is None or not ref or ref < "2015-01":
                    continue
                if "credit market debt to disposable income" in c_low:
                    debt_ratio_series.append({"quarter": ref, "value": round(val, 1)})
                elif "debt service ratio" in c_low and "interest and principal" in c_low:
                    dsr_series.append({"quarter": ref, "value": round(val, 2)})

    print(f"[debt] sample categories: {sorted(sample_cats)}")
    debt_ratio_series.sort(key=lambda x: x["quarter"])
    dsr_series.sort(key=lambda x: x["quarter"])

    return {
        "tableId": "38-10-0238-01",
        "sourceUrl": "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3810023801",
        "latestDebtToIncome": debt_ratio_series[-1] if debt_ratio_series else None,
        "previousDebtToIncome": debt_ratio_series[-2] if len(debt_ratio_series) >= 2 else None,
        "debtToIncomeHistory": debt_ratio_series[-24:],
        "latestDebtServiceRatio": dsr_series[-1] if dsr_series else None,
        "debtServiceRatioHistory": dsr_series[-24:],
    }


def compress_rate_changes(series: list[dict]) -> list[dict]:
    """Return every date where the policy rate changed (plus latest observation)."""
    if not series:
        return []
    changes = [series[0]]
    for row in series[1:]:
        if row["value"] != changes[-1]["value"]:
            changes.append(row)
    if changes[-1]["date"] != series[-1]["date"]:
        changes.append(series[-1])
    return changes


def main():
    policy_raw = fetch_boc_series("V39079", recent=1500)
    bond5y_raw = fetch_boc_series("BD.CDN.5YR.DQ.YLD", recent=300)
    prime_raw = fetch_boc_series("V80691311", recent=300)
    debt = fetch_household_debt()

    policy_changes = compress_rate_changes(policy_raw)[-24:]
    # Monthly snapshots of 5y bond yield
    bond5y_monthly: dict[str, dict] = {}
    for row in bond5y_raw:
        bond5y_monthly[row["date"][:7]] = row
    bond5y_recent = [bond5y_monthly[k] for k in sorted(bond5y_monthly.keys())[-18:]]

    out = {
        "retrieved": date.today().isoformat(),
        "boc": {
            "sourceUrl": "https://www.bankofcanada.ca/rates/interest-rates/canadian-interest-rates/",
            "policyRate": policy_raw[-1] if policy_raw else None,
            "previousPolicyChange": policy_changes[-2] if len(policy_changes) >= 2 else None,
            "policyChanges": list(reversed(policy_changes)),
            "bond5Year": bond5y_raw[-1] if bond5y_raw else None,
            "bond5YearMonthly": bond5y_recent,
            "primeRate": prime_raw[-1] if prime_raw else None,
        },
        "householdDebt": debt,
    }
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(
        f"Wrote rates-and-debt.json: policy={out['boc']['policyRate']}, "
        f"5y={out['boc']['bond5Year']}, prime={out['boc']['primeRate']}, "
        f"dti={debt['latestDebtToIncome']}"
    )


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
