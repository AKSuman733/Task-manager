# Task Manager - Docker Setup Guide

## Prerequisites
- Docker installed ([download](https://www.docker.com/products/docker-desktop))
- Docker Compose installed (comes with Docker Desktop)

## Environment Setup

1. **Copy and update environment file:**
```bash
cp .env.example .env
```

Update `.env` with your values:
- `Mongo_DB_URI`: MongoDB connection string
- `JWT_SECRET`: Your secret key for JWT tokens
- `MONGO_USERNAME`: MongoDB username
- `MONGO_PASSWORD`: MongoDB password

## Running the Application

### Start all services:
```bash
docker-compose up --build
```

### Access the application:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **MongoDB:** localhost:27017

### Useful commands:
```bash
# Stop services
docker-compose down

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f server
docker-compose logs -f client

# Run in background
docker-compose up -d

# Rebuild images
docker-compose build

# Remove all volumes (careful - deletes data!)
docker-compose down -v
```

## Project Structure
```
task-manager/
├── server/              # Express.js backend
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js
│   ├── config/          # Database configuration
│   ├── controllers/      # Route controllers
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   └── middlewares/      # Custom middlewares
├── client/vite-project/ # React/Vite frontend
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js
│   ├── src/
│   └── public/
├── docker-compose.yml   # Docker Compose configuration
└── .env.example         # Environment variables template
```

## Features
- ✅ Multi-stage Docker builds for optimized images
- ✅ MongoDB database with data persistence
- ✅ Hot reload in development mode
- ✅ CORS configured for client-server communication
- ✅ JWT authentication
- ✅ Service dependencies managed by Docker Compose

## Development
```bash
# Install dependencies locally (optional)
cd server && npm install
cd ../client/vite-project && npm install

# Run without Docker
cd server && npm run dev
cd ../client/vite-project && npm run dev
```
