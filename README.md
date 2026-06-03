# 🚀 Hello World App — Automated Container Build Pipeline

A simple Node.js (Express) web application containerised with Docker and automated via GitHub Actions CI/CD pipeline.

## 📂 Project Structure

```
├── index.js                    # Express Hello World app
├── package.json                # Node.js dependencies
├── Dockerfile                  # Docker build instructions
├── .dockerignore               # Files excluded from Docker build
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions CI/CD pipeline
└── README.md
```

## 🏃 Run Locally

```bash
# Install dependencies
npm install

# Start the server
npm start
```

Visit `http://localhost:3000` to see the response.

## 🐳 Run with Docker

```bash
# Build the image
docker build -t hello-world-app .

# Run the container
docker run -p 3000:3000 hello-world-app
```

## ⚙️ CI/CD Pipeline Setup

The GitHub Actions workflow automatically builds and pushes the Docker image to Docker Hub on every push to `main`.

### Required GitHub Secrets

Go to your repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret** and add:

| Secret Name        | Value                          |
|--------------------|--------------------------------|
| `DOCKER_USERNAME`  | Your Docker Hub username       |
| `DOCKER_PASSWORD`  | Your Docker Hub access token   |

> 💡 **Tip:** Use a Docker Hub **Access Token** instead of your password. Generate one at: [Docker Hub → Security → Access Tokens](https://hub.docker.com/settings/security)

## 🔗 API Endpoints

| Method | Endpoint  | Description                  |
|--------|-----------|------------------------------|
| GET    | `/`       | Returns Hello World JSON     |
| GET    | `/health` | Health check (status: healthy)|
