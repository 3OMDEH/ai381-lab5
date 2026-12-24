"""Create an Evidently report comparing training-like traffic to shifted requests."""

from pathlib import Path

import pandas as pd
from evidently import Report
from evidently.presets import DataDriftPreset

ROOT = Path(__file__).resolve().parents[1]
features = ["tenure_months", "monthly_charges", "contract", "internet_service", "support_calls"]
reference = pd.read_csv(ROOT / "data" / "churn_v1.csv")[features].sample(n=500, random_state=381)

# Simulate an operational change: newer customers, higher bills, and more support calls.
current = reference.sample(n=300, replace=True, random_state=5).copy()
current["tenure_months"] = (current["tenure_months"] * 0.35).round().clip(0, 120).astype(int)
current["monthly_charges"] = (current["monthly_charges"] * 1.25).clip(1, 1000)
current["support_calls"] = (current["support_calls"] + 3).clip(0, 50).astype(int)
current["contract"] = "month-to-month"

snapshot = Report([DataDriftPreset(method="psi")]).run(reference_data=reference, current_data=current)
out = ROOT / "artifacts"
out.mkdir(exist_ok=True)
snapshot.save_html(str(out / "drift_report.html"))
snapshot.save_json(str(out / "drift_report.json"))
print(f"Wrote {out / 'drift_report.html'} and {out / 'drift_report.json'}")
