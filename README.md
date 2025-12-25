# Node.js Docker Application

A simple Node.js REST API application containerized with Docker.

## Features

- Express.js web server
- Health check endpoint
- API information endpoint
- Docker containerization
- Optimized Docker image using Alpine Linux

## Prerequisites

- Docker installed on your system
- Docker Hub account (for pushing images)

## Local Development

### Install Dependencies

```bash
npm install
```

### Run Locally (without Docker)

```bash
npm start
```

The application will be available at `http://localhost:3000`

## Docker Usage

### Build Docker Image

```bash
docker build -t nodejs-app:latest .
```

### Run Container

```bash
docker run -d -p 3000:3000 --name nodejs-app nodejs-app:latest
```

### Test the Application

**Health Check Endpoint:**
```bash
curl http://localhost:3000/
```

**API Info Endpoint:**
```bash
curl http://localhost:3000/api/info
```

### View Container Logs

```bash
docker logs nodejs-app
```

### Stop and Remove Container

```bash
docker stop nodejs-app
docker rm nodejs-app
```

## Push to Docker Hub

### 1. Login to Docker Hub

```bash
docker login
```

### 2. Tag the Image

Replace `<your-dockerhub-username>` with your actual Docker Hub username:

```bash
docker tag nodejs-app:latest <your-dockerhub-username>/nodejs-app:latest
```

### 3. Push to Docker Hub

```bash
docker push <your-dockerhub-username>/nodejs-app:latest
```

### 4. Pull and Run from Docker Hub

Anyone can now pull and run your image:

```bash
docker pull <your-dockerhub-username>/nodejs-app:latest
docker run -d -p 3000:3000 <your-dockerhub-username>/nodejs-app:latest
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Health check endpoint |
| `/api/info` | GET | Application information |

## Project Structure

```
.
├── app.js              # Main application file
├── package.json        # Node.js dependencies and scripts
├── Dockerfile          # Docker image definition
├── .dockerignore       # Files to exclude from Docker build
└── README.md           # This file
```

## License

ISC
