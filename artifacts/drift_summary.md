# Evidently drift run

Generated with `python scripts/drift_report.py` using Evidently 0.7.23.

The reference is a deterministic sample of 500 rows from `data/churn_v1.csv` with the target label excluded. The 300-row current batch is sampled from that reference and deliberately shifted to simulate newer customers, higher monthly charges, more support calls, and all month-to-month contracts.

Using PSI, Evidently marked **4 of 5 features as drifted (80%)** at a 0.1 feature threshold:

| Feature | PSI | Drift |
|---|---:|---|
| tenure_months | 4.828 | yes |
| monthly_charges | 0.579 | yes |
| contract | 3.843 | yes |
| internet_service | 0.008 | no |
| support_calls | 9.156 | yes |

The report files are `drift_report.html` (interactive) and `drift_report.json` (machine-readable). This is a controlled demonstration of input distribution change; it does not establish that model accuracy has fallen because the current requests have no labels.
