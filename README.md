# InfraWatch — Containerized Infrastructure Status Dashboard

[![InfraWatch CI/CD Pipeline](https://github.com/Uvindukumarage-code/devops-infrastructure-dashboard/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Uvindukumarage-code/devops-infrastructure-dashboard/actions/workflows/ci-cd.yml)
![Docker](https://img.shields.io/badge/Docker-Nginx%20Alpine-2496ED?logo=docker&logoColor=white)
![Security](https://img.shields.io/badge/Security-Trivy%20Scanned-1904DA?logo=aquasecurity&logoColor=white)

A lightweight, containerized infrastructure monitoring dashboard packaged with **Nginx (Alpine Linux)** and automated through a **DevSecOps CI/CD pipeline** using **GitHub Actions**, **Trivy**, and **GitHub Container Registry (GHCR)**.

---

## Architecture & Pipeline Flow

```text
Code Push (main)
   │
   ▼
[1. Automated Smoke Tests] ──► tests/test.sh (file integrity, DOM hooks, JS syntax)
   │
   ▼
[2. Container Build]       ──► Dockerfile (pinned nginx:1.30.8-alpine + static bundle)
   │
   ▼
[3. DevSecOps Gate]        ──► Trivy Vulnerability Scan (fails pipeline on CRITICAL CVEs)
   │
   ▼
[4. Registry Publish]      ──► ghcr.io/uvindukumarage-code/infrawatch-dashboard:latest & :<sha>
