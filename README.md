# 🚀 Gitea & Drone CI Observability Pipeline | Prometheus & Grafana

![Gitea](https://img.shields.io/badge/Gitea-Self--Hosted-red?style=for-the-badge&logo=gitea)
![Drone CI](https://img.shields.io/badge/Drone_CI-Automation-blue?style=for-the-badge&logo=drone)
![Prometheus](https://img.shields.io/badge/Prometheus-Monitoring-E6522C?style=for-the-badge&logo=prometheus)
![Grafana](https://img.shields.io/badge/Grafana-Visualization-F46800?style=for-the-badge&logo=grafana)
![Docker](https://img.shields.io/badge/Docker-Containerization-2496ED?style=for-the-badge&logo=docker)
![OAuth](https://img.shields.io/badge/OAuth-Authentication-green?style=for-the-badge)
![Linux](https://img.shields.io/badge/Linux-System_Administration-black?style=for-the-badge&logo=linux)

## 📌 Project Overview

This project demonstrates how to build a complete, self-hosted CI/CD observability pipeline using Gitea, Drone CI, Prometheus, Grafana, and Docker Compose.

The primary objective was to establish a fully integrated DevOps environment where source code management, CI/CD automation, infrastructure monitoring, alerting, and backup and recovery work together.

The lab includes SSH key-based authentication, OAuth integration, Prometheus metrics collection, custom Grafana dashboards, PromQL queries, and automated webhook alerting.

Additionally, backup and restore scripts were developed and tested to reconstruct the entire environment, including the sample application and its `.drone.yml` pipeline configuration.

## 🎯 Lab Objectives

- ⚙️ Install and configure self-hosted Gitea.
- 🚀 Deploy Drone CI with Docker Compose.
- 🔐 Configure SSH key-based authentication.
- 🔑 Implement OAuth authentication.
- 🔗 Integrate Gitea with Drone CI.
- 📊 Configure Prometheus metrics collection.
- 📈 Build custom Grafana dashboards.
- 🔍 Write and execute PromQL queries.
- 🚨 Configure Grafana alerting rules.
- 🌐 Integrate webhook-based alert notifications.
- 💾 Develop automated backup scripts.
- ♻️ Implement complete environment restoration.
- 🛠️ Validate application and pipeline recovery.

## 🏗️ Technology Stack

| Technology | Purpose |
|---|---|
| Gitea | Self-hosted Git repository management |
| Drone CI | Continuous Integration and automation |
| Prometheus | Metrics collection and monitoring |
| Grafana | Dashboards and alert management |
| Docker | Containerization |
| Docker Compose | Multi-container infrastructure |
| SSH | Secure authentication |
| OAuth | Authentication and authorization |
| PromQL | Metrics querying and analysis |
| Webhook | Automated alert notifications |
| Bash | Backup and restore automation |
| Linux | Infrastructure administration |

## 🏛️ Architecture Overview

The lab integrates source code management, CI/CD automation, monitoring, alerting, and disaster recovery into one observability architecture.

### 1️⃣ CI/CD Architecture

```text
             Developer
                 |
                 v
            SSH / OAuth
                 |
                 v
             Gitea Server
                 |
                 v
              Drone CI
                 |
                 v
          Pipeline Execution
                 |
                 v
          Sample Application
                 |
                 v
          Build Information
```

### 2️⃣ Monitoring Architecture

```text
              Drone CI
                  |
                  v
           Drone Metrics
                  |
                  v
              Prometheus
                  |
                  v
               Grafana
                  |
          +-------+-------+
          |               |
          v               v
      Dashboards       Alert Rules
                          |
                          v
                       Webhook
                          |
                          v
                  Webhook Receiver
```

### 3️⃣ Backup and Recovery Architecture

```text
             Gitea & Drone
                   |
                   v
             Backup Scripts
                   |
                   v
             Backup Storage
                   |
                   v
             Restore Scripts
                   |
                   v
          Docker Compose Stack
                   |
          +--------+--------+
          |        |        |
          v        v        v
        Gitea    Drone   Prometheus
          |        |        |
          +--------+--------+
                   |
                   v
                Grafana
                   |
                   v
          Application & Pipeline
              Reconstructed
```

## 🧪 Key Lab Implementations

### 🔐 1. Gitea Installation and SSH Authentication

Installed and configured a self-hosted Gitea server.

Key activities:

- Deployed Gitea using Docker Compose.
- Configured SSH-based authentication.
- Generated and registered SSH keys.
- Verified secure Git repository access.
- Created and managed sample repositories.

### 🔑 2. OAuth Authentication Integration

Configured OAuth authentication to connect Gitea with Drone CI.

Key activities:

- Configured OAuth application settings.
- Integrated Gitea authentication with Drone CI.
- Configured the required client credentials.
- Established authenticated access to repositories.
- Verified the integration.

### 🚀 3. Drone CI Integration

Deployed and configured Drone CI alongside Gitea.

Key activities:

- Configured Drone CI server.
- Connected Drone to Gitea through OAuth.
- Registered and activated the sample repository.
- Configured the `.drone.yml` pipeline.
- Triggered actual CI/CD builds.
- Verified successful pipeline execution.

### 📊 4. Prometheus Metrics Collection

Configured Prometheus to collect Drone CI metrics.

Key activities:

- Deployed Prometheus using Docker Compose.
- Configured the Docker networking environment.
- Added Drone metrics as a Prometheus scrape target.
- Verified connectivity between monitoring services.
- Confirmed that metrics were successfully collected.

### 📈 5. Grafana Dashboard Development

Created a custom Grafana dashboard using actual metrics from the Drone CI environment.

Dashboard activities:

- Connected Grafana to Prometheus.
- Created dashboard panels individually.
- Developed real PromQL queries.
- Visualized CI/CD build information.
- Monitored build activity and pipeline performance.
- Validated dashboard results using personally triggered builds.

### 🔍 6. PromQL Query Implementation

Used PromQL to retrieve and analyze monitoring data.

The lab demonstrated how PromQL can be used to:

- Query Drone CI metrics.
- Analyze build activity.
- Monitor pipeline performance.
- Visualize metrics over time.
- Build meaningful Grafana dashboard panels.

### 🚨 7. Grafana Alerting and Webhook Integration

Configured a live alerting workflow using Grafana and a webhook receiver.

Key activities:

- Created Grafana alert rules.
- Connected alert evaluation to Prometheus metrics.
- Configured webhook notification delivery.
- Used Docker service-name networking to reach the webhook receiver.
- Triggered and verified actual alert notifications.

This demonstrated how monitoring events can automatically generate notifications without relying on hardcoded container IP addresses.

### 💾 8. Automated Backup and Restore

Developed backup and restore scripts to preserve and reconstruct the complete DevOps environment.

The backup and recovery process covered:

- Gitea configuration and repository data.
- Drone CI configuration.
- Docker Compose environment.
- Prometheus configuration.
- Grafana configuration and dashboards.
- Sample application source code.
- `.drone.yml` pipeline configuration.

Successfully tested restoration to confirm that the environment could be reconstructed rather than merely recovering its top-level directory.

## 🔄 Complete CI/CD Observability Workflow

```text
       Developer Pushes Code
                |
                v
             Gitea
                |
                v
             Drone CI
                |
                v
        Pipeline Execution
                |
                v
         Build Metrics
                |
                v
            Prometheus
                |
                v
             Grafana
                |
         +------+------+
         |             |
         v             v
      Dashboard     Alert Rules
                       |
                       v
                    Webhook
                       |
                       v
                 Notification
```

## 🧪 Testing and Validation

The lab included practical validation of the complete environment.

### ✅ Authentication and Integration
- Verified SSH key-based Git authentication.
- Tested OAuth authentication.
- Confirmed Gitea and Drone CI integration.
- Verified repository activation.

### ✅ CI/CD Pipeline
- Triggered actual Drone CI builds.
- Verified pipeline execution.
- Confirmed sample application configuration.
- Validated `.drone.yml` functionality.

### ✅ Monitoring
- Verified Prometheus connectivity.
- Confirmed Drone metrics collection.
- Executed PromQL queries.
- Validated Grafana dashboard panels.

### ✅ Alerting
- Configured Grafana alert rules.
- Connected the webhook receiver.
- Verified Docker service-name connectivity.
- Confirmed live alert delivery.

### ✅ Backup and Recovery
- Executed backup scripts.
- Restored the Docker Compose environment.
- Reconstructed the sample application.
- Recovered the `.drone.yml` pipeline.
- Verified the restored environment.

## 📋 Verification Checklist

- [x] Gitea server installed and configured.
- [x] SSH key-based authentication implemented.
- [x] OAuth authentication configured.
- [x] Drone CI server deployed.
- [x] Gitea and Drone CI integrated.
- [x] Sample repository activated.
- [x] CI/CD pipeline configured.
- [x] Actual pipeline builds triggered.
- [x] Prometheus deployed.
- [x] Docker Compose networking configured.
- [x] Drone metrics collection verified.
- [x] Grafana connected to Prometheus.
- [x] Custom Grafana dashboard created.
- [x] PromQL queries implemented.
- [x] Grafana alert rules configured.
- [x] Webhook receiver integrated.
- [x] Live alert delivery verified.
- [x] Backup scripts developed.
- [x] Restore scripts tested.
- [x] Sample application recovered.
- [x] `.drone.yml` pipeline configuration restored.

## 💡 Skills Gained

Through this hands-on lab, I strengthened my practical knowledge of:

- 🔹 Self-hosted Git administration.
- 🔹 Drone CI pipeline automation.
- 🔹 SSH authentication and security.
- 🔹 OAuth integration.
- 🔹 Docker and Docker Compose.
- 🔹 Prometheus monitoring.
- 🔹 Grafana dashboard development.
- 🔹 PromQL query writing.
- 🔹 CI/CD observability.
- 🔹 Webhook-based alerting.
- 🔹 Docker service networking.
- 🔹 Bash scripting and automation.
- 🔹 Backup and disaster recovery.
- 🔹 Infrastructure troubleshooting.

## 🌟 Real-World Applications

The concepts demonstrated in this lab are directly applicable to production DevOps environments.

They help organizations:

- Monitor CI/CD pipeline performance.
- Identify build failures and operational issues.
- Visualize infrastructure and application metrics.
- Receive automated monitoring notifications.
- Secure source code management workflows.
- Improve deployment visibility.
- Recover infrastructure after failures.
- Maintain reproducible DevOps environments.

## 🔮 Future Improvements

Potential enhancements for this project include:

1. **Docker Image Build and Push:** Add a second pipeline step using `plugins/docker` to build and push application images to a container registry.
2. **Advanced Grafana Alerting:** Configure alerts for sustained high build failure rates using longer rolling evaluation windows.
3. **Slack Integration:** Replace the test webhook receiver with a real Slack notification integration.
4. **Email Notifications:** Configure email-based alert routing for CI/CD incidents.
5. **Advanced Dashboards:** Add more detailed panels for build duration, success rates, and failure trends.
6. **Automated Backup Scheduling:** Schedule regular backups using cron jobs.
7. **Disaster Recovery Testing:** Introduce automated recovery validation to test backup integrity and restoration consistency.

## 🎓 Learning Outcome

This lab demonstrates how to build a complete, self-hosted CI/CD observability environment by integrating source code management, pipeline automation, metrics collection, dashboard visualization, alerting, and disaster recovery.

By combining Gitea, Drone CI, Prometheus, Grafana, and Docker Compose, I gained practical experience in monitoring real CI/CD workloads and building production-style observability workflows.

One of the most important achievements was successfully validating the complete alerting and recovery processes, including live webhook notifications and restoration of the sample application with its original pipeline configuration.

This project provides a strong foundation for designing reliable, observable, and recoverable DevOps infrastructure.

---

## 👨‍💻 Author

**Hafiz Muhammad Salman**

🚀 Cloud DevOps Engineer | Linux System Administrator

🔗 **GitHub:** https://github.com/msalman199

🔗 **LinkedIn:** https://www.linkedin.com/in/hafiz-muhammad-salman-519359350/

---

⭐ If you find this project useful, don't forget to star the repository!

**#DroneCI #Gitea #Prometheus #Grafana #DevOps #CICD #Observability #Docker #Automation #Monitoring #Linux #DisasterRecovery**
