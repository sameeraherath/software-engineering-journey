# Stage 07 – Cloud Native & SRE

Run your app on Kubernetes and keep it reliable.

## Topics

- [ ] Kubernetes (pods, deployments, services, ingress, config, secrets)
- [ ] Helm
- [ ] Microservices basics
- [ ] Prometheus
- [ ] Grafana
- [ ] SLIs, SLOs and error budgets
- [ ] Alerting
- [ ] Incident response
- [ ] Postmortems
- [ ] Load testing (k6 or similar)

## Project 1: task-manager-k8s

**Goal:** Run task-manager on Kubernetes with monitoring.

**Requirements**
- Helm chart for the app.
- Health checks (liveness and readiness probes).
- Resource limits and autoscaling.
- Prometheus metrics and a Grafana dashboard.
- Define at least 2 SLIs and SLOs.
- Alerts based on the SLOs.
- A load test with results in the README.

**Done when**
- [ ] The app runs on a local or cloud cluster with one Helm command.
- [ ] Dashboard and alerts work.
- [ ] Pushed to GitHub.

## Project 2: break it, detect it, fix it

**Goal:** Practise a real incident on task-manager.

**Requirements**
- Break the app on purpose (for example: kill the database, add slow responses, fill memory).
- Your alerts must detect it. Do not look at the cause first.
- Find the cause using dashboards and logs, then fix it.
- Write a blameless postmortem: timeline, impact, root cause, actions.

**Done when**
- [ ] An alert fired for the problem.
- [ ] The postmortem is written and pushed.
- [ ] At least one action from the postmortem is done.

> SRE roles: apply after this stage **plus** some work experience.

## My notes

