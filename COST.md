# AKS monthly cost estimate

This is a small, always-on teaching deployment equivalent to the local cluster: one AKS cluster, three Linux worker nodes so the API and observability components can schedule together, and one 32-GiB Standard SSD per node. Assumption: East US, pay-as-you-go, 730 hours/month, no reservations, taxes, discounts, backups, or significant outbound traffic.

| Item | Assumption | Estimate/month (USD) |
|---|---:|---:|
| AKS control plane | Free tier | $0.00 |
| Worker compute | 3 × Standard_B2s at $0.0416/hour × 730 | $91.10 |
| OS/data disks | 3 × 32-GiB Standard SSD (E4) at about $2.40 | $7.20 |
| Public load balancer, public IP, and network egress | Variable; allow $10 budget placeholder | $10.00 |
| **Estimated total** |  | **$108.30/month** |

The node size is illustrative and burstable; sustained CPU use, a larger Prometheus retention window, or production availability requirements would need larger nodes and increase the estimate. The free AKS tier has no control-plane charge; compute and attached resources remain billable. Azure prices vary by region and date, and actual network charges depend on usage. Recheck the deployment in the [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/) before provisioning. The calculator uses selected service, region, and SKU details to produce estimates.

Price references checked 25 Dec 2026: [AKS pricing tiers](https://learn.microsoft.com/azure/aks/free-standard-pricing-tiers), [AKS pricing](https://azure.microsoft.com/en-us/pricing/details/kubernetes-service/), and [Azure B2s East US list-price reference](https://beamreach.ai/tools/instances/azure/b2s.html). The VM reference gives $0.0416/hour ($30.37/month at 730 hours); the AKS control plane on the Free tier is $0. The disk and network rows are planning allowances and should be replaced by the region-specific calculator output for a real deployment.
