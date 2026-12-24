# k6 load run

Run against the local Gateway with `docker run --rm -v "$PWD:/work" -w /work grafana/k6 run -e BASE_URL=http://host.docker.internal load/k6.js` from WSL (or use `BASE_URL=http://127.0.0.1` with a locally installed k6).

Recorded run on 25 Dec 2026 used a 30-second ramp to 5 VUs, 90 seconds to 30 VUs, then a 30-second ramp down. k6 completed 4,713 POST requests to `/predict` with 0 failed requests; p95 latency was 956.5 ms. All 9,426 response checks passed.

The Kubernetes HPA observed CPU at 387% against its 70% target and scaled the Deployment from 2 replicas to 8. Capture the Grafana dashboard and `kubectl get hpa -w` output during the video checkpoint.
