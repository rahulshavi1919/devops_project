# Demo App – Docker, Kubernetes & Helm

This project demonstrates how to containerize a Node.js application using Docker,
deploy it to Kubernetes (Minikube), and manage releases using Helm.

## 🛠 Tech Stack

- Node.js (Express)
- Docker
- Kubernetes (Minikube)
- Helm
- Git & GitHub
- Linux


## 📂 Repository Structure

```text
.
├── app/                # Application source code
├── docker/             # Dockerfile and docker configs
├── k8s/                # Raw Kubernetes manifests (optional)
├── helm/               # Helm chart for deployment
├── scripts/            # Helper scripts
└── README.md


---

### 4️⃣ Application Overview

```md
## 🚀 Application Overview

- Simple Node.js Express application
- Exposes REST endpoint `/`
- Health check endpoint `/healthz`
- Runs on port `3000`


## ✅ Prerequisites

Make sure you have the following installed:

- Docker
- Minikube
- kubectl
- Helm
- Node.js (optional, for local testing)


## 🐳 Build & Run with Docker

Build the Docker image:

```bash
docker build -t demo-app:1.0.0 -f docker/Dockerfile .
docker run --rm -p 8080:3000 demo-app:1.0.0
curl http://localhost:8080


Start Minikube:

```bash
minikube start --driver=docker


Load Docker image into Minikube:

minikube image load demo-app:1.0.0

nstall the Helm chart:

```bash
helm install demo helm/demo-app

Verify deployment:

kubectl get pods
kubectl get svc

Access the application:

kubectl port-forward svc/demo-app 8080:80
curl http://localhost:8080

Build and load a new image version:

```bash
docker build -t demo-app:1.0.1 -f docker/Dockerfile .
minikube image load demo-app:1.0.1

Upgrade the Helm release:

helm upgrade demo helm/demo-app --set image.tag=1.0.1
helm history demo

helm history demo

helm rollback demo 1
