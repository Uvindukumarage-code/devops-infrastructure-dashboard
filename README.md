# InfraWatch — Containerized Infrastructure Status Dashboard

[![InfraWatch CI/CD Pipeline](https://github.com/Uvindukumarage-code/devops-infrastructure-dashboard/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Uvindukumarage-code/devops-infrastructure-dashboard/actions/workflows/ci-cd.yml)
![Docker](https://img.shields.io/badge/Docker-Nginx%20Alpine-2496ED?logo=docker&logoColor=white)
![Security](https://img.shields.io/badge/Security-Trivy%20Scanned-1904DA?logo=aquasecurity&logoColor=white)

A lightweight, containerized infrastructure monitoring dashboard packaged with **Nginx (Alpine Linux)** and automated through a **DevSecOps CI/CD pipeline** using **GitHub Actions**, **Trivy**, and **GitHub Container Registry (GHCR)**.

---

## Project Overview

InfraWatch provides a centralized dashboard for visualizing the status of a simulated infrastructure environment.

It displays server information, resource utilization, service health, and system activity logs through a responsive web interface.

The application currently uses simulated infrastructure data to demonstrate monitoring concepts and dashboard functionality.

---

## Key Features

- **Infrastructure Overview:** Displays total servers, online servers, offline servers, and average CPU utilization.
- **Server Fleet Monitoring:** Displays hostname, IP address, operating system, CPU usage, RAM usage, uptime, and server status.
- **Service Health:** Displays the operational status of core services.
- **Activity Logs:** Displays simulated infrastructure events and system alerts.
- **Dynamic Metrics:** Simulates CPU utilization changes and refreshes dashboard information automatically.
- **Containerized Deployment:** Packages the application using Docker and Nginx Alpine.
- **Automated CI/CD:** Executes automated tests, builds Docker images, scans for vulnerabilities, and publishes images.

---

## Dashboard Preview

<!-- Add your actual dashboard screenshot here -->

![InfraWatch Dashboard](screenshots/dashboard.png)

---

## Architecture & CI/CD Pipeline

The project uses an automated pipeline triggered by pushes and pull requests targeting the main branch.

```text
              Developer
                  |
                  v
             GitHub Push
                  |
                  v
          Automated Smoke Tests
                  |
                  v
            Docker Build
                  |
                  v
          Trivy Security Scan
                  |
           +------+------+
           |             |
         Failed        Passed
           |             |
           v             v
       Stop Build    Registry Login
                         |
                         v
                  Publish Docker Image
                         |
                         v
                  GitHub Container
                      Registry
```

### Pipeline Stages

**1. Automated Testing**

The GitHub Actions workflow executes `tests/test.sh` to verify:

- Required application files.
- HTML stylesheet and JavaScript references.
- Required DOM elements.
- JavaScript syntax using Node.js.

**2. Docker Image Build**

The application is packaged into a Docker image using the Nginx Alpine base image.

**3. Security Scanning**

Trivy scans the built Docker image for CRITICAL vulnerabilities.

The pipeline fails if qualifying critical vulnerabilities are detected. Unfixed vulnerabilities are ignored by the current configuration.

**4. Container Registry Publishing**

After successful testing and security scanning, the Docker image is published to GitHub Container Registry.

Images are tagged using:

- `latest`
- Git commit SHA

Publishing occurs only on pushes to the main branch.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Dashboard styling |
| JavaScript | Dynamic dashboard rendering |
| Nginx Alpine | Lightweight web server |
| Docker | Application containerization |
| Docker Compose | Container deployment |
| GitHub Actions | CI/CD automation |
| Trivy | Container vulnerability scanning |
| GitHub Container Registry | Docker image storage |
| Bash | Automated smoke testing |

---

## Project Structure

```text
devops-infrastructure-dashboard/
├── app/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── tests/
│   └── test.sh
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── README.md
└── .gitattributes
```

---

## Installation & Local Setup

### Prerequisites

- Git
- Docker Desktop or Docker Engine
- Docker Compose

### 1. Clone the Repository

```bash
git clone https://github.com/Uvindukumarage-code/devops-infrastructure-dashboard.git

cd devops-infrastructure-dashboard
```

### 2. Build and Start the Container

```bash
docker compose up --build -d
```

### 3. Access the Dashboard

Open your browser:

http://localhost:8080

### 4. Check Container Status

```bash
docker ps
```

### 5. View Container Logs

```bash
docker compose logs -f web
```

### 6. Stop the Application

```bash
docker compose down
```

---

## Running Automated Tests Locally

Execute the smoke test script:

```bash
bash tests/test.sh
```

The script validates application file integrity, HTML references, required DOM elements, and JavaScript syntax when Node.js is installed.

---

## Docker Image

The application uses Nginx Alpine as its web server.

The Dockerfile:

- Uses a version-tagged Nginx Alpine base image.
- Removes the default Nginx welcome page.
- Copies the application files into the Nginx web directory.
- Exposes port 80 inside the container.

Docker Compose maps the container's port 80 to port 8080 on the host.

---

## Security Implementation

InfraWatch integrates Trivy into its CI/CD pipeline to identify critical vulnerabilities in the Docker image before publishing.

The current security workflow:

- Scans the built container image.
- Checks for CRITICAL severity vulnerabilities.
- Ignores unfixed vulnerabilities.
- Prevents publishing when the configured security gate fails.

This provides an automated security validation step within the deployment workflow.

---

## Current Limitations

- Infrastructure metrics are simulated rather than collected from actual servers.
- The dashboard currently uses static infrastructure data with simulated CPU fluctuations.
- Server health checks are not connected to real infrastructure.
- The current test suite focuses on basic smoke testing rather than comprehensive application testing.

---

## Future Improvements

- Integrate Prometheus and Node Exporter for real infrastructure metrics.
- Introduce Grafana for advanced monitoring and visualization.
- Implement real server health checks.
- Expand automated application and container testing.
- Improve container hardening and runtime security.
- Introduce automated deployment to a remote server.

---

## Author

**Uvindu Kumarage**

Software Engineering Undergraduate

GitHub: [@UvinduKumarage-code](https://github.com/Uvindukumarage-code)

---

*InfraWatch is a learning and portfolio project focused on containerization, DevOps automation, and DevSecOps practices.*

