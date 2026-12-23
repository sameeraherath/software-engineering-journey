# Stage 05 – DevOps

Run, package and ship your app automatically.

## Topics

- [ ] Linux (files, permissions, processes, services)
- [ ] Networking (IP, DNS, ports, TCP, HTTP, TLS)
- [ ] Bash scripting
- [ ] Docker (images, containers, volumes, Docker Compose)
- [ ] GitHub Actions (CI pipelines)

## Project: task-manager-devops

**Goal:** Make task-manager easy to run and automatically tested.

**Requirements**
- Dockerfiles for the API and the web app.
- Docker Compose that starts API, web, PostgreSQL and Redis with one command.
- GitHub Actions pipeline: lint, test and build images on every push.
- A Bash script for a common job (for example, database backup).
- No secrets in images or in the repo.

**Done when**
- [ ] `docker compose up` starts the whole app.
- [ ] The CI pipeline is green.
- [ ] Pushed to GitHub.

## My notes

