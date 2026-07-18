# ☁️ CloudForge

> **Production-Ready Cloud Deployment & Monitoring Platform**

CloudForge is an enterprise-grade DevOps platform that demonstrates a complete cloud-native deployment workflow using modern DevOps tools and best practices. The project automates application deployment, infrastructure provisioning, container orchestration, and real-time monitoring to deliver a scalable, secure, and production-ready deployment pipeline.

---

## 🚀 Overview

CloudForge showcases how modern applications can be deployed automatically from source code to production using Continuous Integration, Continuous Delivery, Infrastructure as Code, containerization, Kubernetes orchestration, and monitoring.

The platform demonstrates an end-to-end DevOps lifecycle that includes source control, automated testing, Docker image creation, infrastructure provisioning, Kubernetes deployment, and performance monitoring.

---

# ✨ Features

- Automated CI/CD Pipeline
- Infrastructure as Code (Terraform)
- Docker Containerization
- Kubernetes Orchestration
- AWS Cloud Deployment
- GitHub Actions Integration
- Jenkins Automation
- Spring Boot Deployment
- Prometheus Monitoring
- Grafana Dashboards
- Auto Scaling Ready
- Rolling Updates
- Production Architecture
- Secure Infrastructure
- Responsive React UI
- Dark & Light Theme
- Interactive Architecture Diagram
- Monitoring Dashboard
- Technical Documentation

---

# 🏗 Architecture

```
                    Developer
                        │
                        ▼
               GitHub Repository
                        │
                        ▼
               GitHub Actions
                        │
                        ▼
                   Jenkins CI
                        │
          ┌─────────────┴─────────────┐
          ▼                           ▼
    Run Tests                 Build Spring Boot
          │                           │
          └─────────────┬─────────────┘
                        ▼
              Build Docker Image
                        │
                        ▼
              Container Registry
                        │
                        ▼
              Terraform Apply
                        │
                        ▼
                  AWS Infrastructure
                        │
                        ▼
              Kubernetes Cluster
                        │
                        ▼
              Spring Boot Pods
                        │
                        ▼
                 Load Balancer
                        │
                        ▼
                     End Users

Monitoring Stack

Prometheus
      │
      ▼
Grafana Dashboard
```

---

# ⚙ Technology Stack

## Frontend

- React 19
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- Recharts

## Backend

- Spring Boot
- REST APIs

## Cloud

- AWS EC2
- VPC
- IAM
- Security Groups

## DevOps

- Docker
- Kubernetes
- Terraform
- Jenkins
- GitHub Actions

## Monitoring

- Prometheus
- Grafana
- Node Exporter

## Scripting

- Linux
- Bash

---

# 📂 Project Structure

```
CloudForge
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── constants/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── routes/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

---

# 🔄 DevOps Workflow

1. Developer pushes code to GitHub
2. GitHub Actions triggers the pipeline
3. Jenkins executes automated build
4. Unit tests are executed
5. Spring Boot application is packaged
6. Docker image is built
7. Image is pushed to registry
8. Terraform provisions AWS infrastructure
9. Kubernetes deploys the latest image
10. Prometheus collects metrics
11. Grafana visualizes system health

---

# 📊 Monitoring Metrics

CloudForge continuously monitors:

- CPU Usage
- Memory Usage
- Disk Utilization
- Network Traffic
- Pod Health
- Deployment Status
- Container Health
- Response Time
- Error Rate
- Requests Per Second
- Node Availability

---

# ☁ Infrastructure

CloudForge provisions infrastructure using Terraform.

Infrastructure includes:

- AWS EC2
- Virtual Private Cloud (VPC)
- IAM Roles
- Security Groups
- Kubernetes Cluster
- Docker Runtime
- Load Balancer
- Networking

---

# 🐳 Docker

Docker is used to:

- Package Spring Boot application
- Create lightweight containers
- Ensure consistent environments
- Simplify deployments
- Improve portability

---

# ☸ Kubernetes

CloudForge demonstrates:

- Pods
- Deployments
- ReplicaSets
- Services
- Ingress
- Rolling Updates
- Horizontal Scaling
- Self Healing

---

# 🔥 CI/CD Pipeline

```
Developer

↓

GitHub

↓

GitHub Actions

↓

Jenkins

↓

Run Tests

↓

Build Spring Boot

↓

Docker Build

↓

Push Docker Image

↓

Terraform Apply

↓

Deploy to Kubernetes

↓

Health Check

↓

Production
```

---

# 📈 Grafana Dashboard

The monitoring dashboard visualizes:

- CPU Usage
- RAM Usage
- Network Throughput
- Pod Status
- Node Health
- Deployment Health
- Request Rate
- Error Rate
- Latency

---

# 📸 Screenshots

- Home Dashboard
- Architecture
- GitHub Actions
- Jenkins Pipeline
- Terraform Apply
- AWS Infrastructure
- Docker Images
- Kubernetes Dashboard
- Grafana Dashboard
- Prometheus Targets

---

# 🚀 Getting Started

## Prerequisites

- Node.js 20+
- npm
- Docker
- Kubernetes
- Terraform
- AWS CLI
- Git

---

## Installation

Clone the repository

```bash
git clone https://github.com/yourusername/cloudforge.git
```

Go inside the project

```bash
cd cloudforge
```

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```

Build production

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

# 📌 Future Improvements

- Helm Charts
- ArgoCD
- GitOps Workflow
- Istio Service Mesh
- ELK Stack
- Loki Logging
- Multi-Cluster Deployment
- Canary Deployment
- Blue-Green Deployment
- Auto Rollback
- Cost Monitoring
- Multi-Cloud Support

---

# 🎯 Learning Outcomes

This project demonstrates practical knowledge of:

- Cloud Computing
- Infrastructure as Code
- Docker
- Kubernetes
- Continuous Integration
- Continuous Delivery
- Monitoring
- Cloud Security
- DevOps Best Practices
- Production Deployments

---

# 👨‍💻 Author

**Tejas Shinde**

Final Year Computer Science Engineering Student

Interested in:

- Cloud Computing
- DevOps
- Backend Development
- Kubernetes
- AWS
- Distributed Systems

---

# 📄 License

This project is licensed under the MIT License.

---

# ⭐ Support

If you found this project useful:

- ⭐ Star the repository
- 🍴 Fork the project
- 🛠 Contribute improvements
- 📢 Share feedback

---

<p align="center">

**CloudForge — Deploy Smarter. Monitor Better. Scale Confidently.**

</p>