# Churn API prediction availability SLO

## Objective

At least **99% of eligible `/predict` requests return a successful 2xx response in each rolling 24-hour window**.

## Measurement

- **Good events:** requests to `/predict` with an HTTP 2xx status.
- **Eligible events:** requests to `/predict` with an HTTP 2xx or 5xx status.
- **Bad events:** eligible requests that return HTTP 5xx.
- Client validation errors (HTTP 4xx) are excluded because they do not indicate a service failure.
- **Error budget:** 1% of eligible requests in the 24-hour window.
- **Prometheus series:** `http_requests_total{path="/predict",status=...}`.

The dashboard shows the rolling five-minute 5xx fraction. `ChurnAPISLOViolation` fires when that fraction exceeds 1% continuously for five minutes. The alert gives an early warning; the 24-hour request ratio is the SLO measurement window. Prometheus retention is two days, so the local cluster keeps enough data to evaluate this window.

## PromQL

```promql
sum(rate(http_requests_total{namespace="ai381-lab5",path="/predict",status=~"5.."}[24h]))
/
clamp_min(sum(rate(http_requests_total{namespace="ai381-lab5",path="/predict",status=~"2..|5.."}[24h])), 1e-9)
```

The SLO is met when the result is at most `0.01`.
