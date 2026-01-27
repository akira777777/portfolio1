# Docker Setup Guide

## Overview

This project includes Docker and Docker Compose configuration for both development and production environments.

### Project Structure
```
.
├── Dockerfile           # Production multi-stage build
├── Dockerfile.dev       # Development with hot reload
├── docker-compose.yml   # Service orchestration (dev + prod profiles)
├── docker.sh            # Utility script for common operations
├── .dockerignore         # Files to exclude from Docker build
└── .env.docker          # Environment template
```

---

## Quick Start

### 1. Prepare Environment
```bash
# Copy environment template to local file
cp .env.docker .env.local

# Edit .env.local with your Gemini API key
# GEMINI_API_KEY=your_api_key_here
```

### 2. Development (Recommended for local work)
```bash
# Make script executable (Linux/Mac)
chmod +x docker.sh

# Start development environment with hot reload
./docker.sh start dev

# View logs
./docker.sh logs dev

# Stop containers
./docker.sh stop
```

Browser: http://localhost:3000

### 3. Production
```bash
# Build and run optimized production build
./docker.sh build prod
./docker.sh start prod

# View logs
./docker.sh logs prod
```

---

## Docker Images

### Development Image (`Dockerfile.dev`)
- **Base**: `node:20-alpine`
- **Features**:
  - Hot Module Reload (HMR) enabled
  - Source code mounted as volume (`/app`)
  - Development tools: git, curl, wget
  - Health checks every 30 seconds
- **Command**: `npm run dev -- --host`
- **Port**: 3000 (exposed)

### Production Image (`Dockerfile`)
- **Base**: `node:20-alpine`
- **Features**:
  - Multi-stage build (optimized for size)
  - Dependencies cached in first stage
  - Source built in second stage
  - Served via `serve` package (optimized serving)
  - Health checks with wget
  - Restart policy: `unless-stopped`
- **Command**: `serve -s dist -l 3000`
- **Port**: 3000 (exposed)
- **Size**: ~150MB (optimized)

---

## Docker Compose Configuration

### Profiles

#### Development Profile (`--profile dev`)
```yaml
dev:
  - Builds from `Dockerfile.dev`
  - Mounts source code as volume
  - Environment: `NODE_ENV=development`
  - Port: 3000:3000
  - Auto-restart: disabled
```

#### Production Profile (`--profile prod`)
```yaml
prod:
  - Builds from `Dockerfile`
  - No volumes (immutable container)
  - Environment: `NODE_ENV=production`
  - Port: 3000:3000
  - Auto-restart: `unless-stopped`
```

### Network
- All services connected via `portfolio-network` bridge

### Environment Variables
Both images receive:
- `GEMINI_API_KEY` (from `.env.local`)
- `NODE_ENV` (dev/production)

---

## Utility Script: `docker.sh`

### Available Commands

#### `build [dev|prod|all]`
Builds Docker images.

```bash
./docker.sh build dev              # Development image only
./docker.sh build prod             # Production image only
./docker.sh build                  # Both images
```

#### `start [dev|prod]`
Starts and runs containers.

```bash
./docker.sh start dev              # Development (default)
./docker.sh start prod             # Production
./docker.sh start                  # Development
```

#### `stop`
Stops all running containers.

```bash
./docker.sh stop
```

#### `restart [dev|prod]`
Restarts containers.

```bash
./docker.sh restart dev            # Restart dev
./docker.sh restart prod           # Restart prod
./docker.sh restart                # Restart all
```

#### `logs [dev|prod]`
View container logs in real-time (follows logs).

```bash
./docker.sh logs dev               # Development logs
./docker.sh logs prod              # Production logs
./docker.sh logs                   # All logs
```

#### `status`
Shows running containers and their status.

```bash
./docker.sh status
```

#### `clean [all]`
Clean up Docker resources.

```bash
./docker.sh clean                  # Stop and remove containers
./docker.sh clean all              # Also remove images and volumes
```

#### `shell [dev|prod]`
Opens an interactive shell inside a running container.

```bash
./docker.sh shell dev              # Development container shell
./docker.sh shell prod             # Production container shell
./docker.sh shell                  # Development (default)
```

#### `help`
Shows help message.

```bash
./docker.sh help
```

---

## Direct Docker Compose Usage

### Development
```bash
# Start with mounted volumes for hot reload
docker-compose --profile dev up -d

# View logs
docker-compose logs -f dev

# Execute command in container
docker-compose exec dev npm run build

# Stop
docker-compose --profile dev down
```

### Production
```bash
# Start optimized production build
docker-compose --profile prod up -d

# View logs
docker-compose logs -f prod

# Check health
docker-compose ps

# Stop
docker-compose --profile prod down
```

### All Containers
```bash
# Start both dev and prod (unusual, but possible)
docker-compose up -d

# View all logs
docker-compose logs -f

# Stop all
docker-compose down
```

---

## Environment Variables

### `.env.local` (Required for Docker)
Create from template:
```bash
cp .env.docker .env.local
```

Edit with your values:
```env
# Gemini API Configuration
GEMINI_API_KEY=your_actual_key_here

# Node Environment (set by compose)
NODE_ENV=development

# Server Configuration (set by compose)
VITE_PORT=3000
VITE_HOST=0.0.0.0
```

### Variables Passed to Container
- `GEMINI_API_KEY`: From `.env.local`
- `NODE_ENV`: `development` (dev) or `production` (prod)

---

## Health Checks

Both images include health checks:

```bash
# Development (curl)
curl -f http://localhost:3000 || exit 1
# Interval: 30s | Timeout: 3s | Retries: 3

# Production (wget)
wget --no-verbose --tries=1 --spider http://localhost:3000
# Interval: 30s | Timeout: 3s | Retries: 3
```

Check container health:
```bash
docker-compose ps
# STATUS shows "(healthy)" or "(unhealthy)"
```

---

## Port Mapping

| Service | Host Port | Container Port | Protocol |
|---------|-----------|----------------|----------|
| Dev     | 3000      | 3000           | HTTP     |
| Prod    | 3000      | 3000           | HTTP     |

**Note**: If port 3000 is in use, modify `docker-compose.yml`:
```yaml
ports:
  - "3001:3000"  # Access on http://localhost:3001
```

---

## Volume Mounts

### Development
```yaml
volumes:
  - .:/app                      # Mount entire project
  - /app/node_modules           # Use container's node_modules (faster)
```

**Benefits**:
- Live code editing
- Changes reflect immediately (HMR)
- Shared node_modules prevents reinstalls

### Production
```yaml
# No volumes - immutable container
```

**Benefits**:
- Smaller surface area
- Reproducible builds
- Consistent across environments

---

## Common Tasks

### Build Optimized Production Image
```bash
./docker.sh build prod
```

Size: ~150MB (Alpine base + dependencies + dist build)

### Run Development with Latest Code
```bash
./docker.sh start dev
# Code changes auto-reload (HMR enabled)
```

### Debug in Production Container
```bash
./docker.sh shell prod
npm run build        # Rebuild
npm run preview      # Test production build
```

### View Real-Time Logs
```bash
./docker.sh logs dev  # Development
./docker.sh logs prod # Production
```

Press `Ctrl+C` to exit logs.

### Deploy to Server
```bash
# On your server (requires Docker/Docker Compose)

# 1. Clone repository
git clone <your-repo> portfolio
cd portfolio

# 2. Setup environment
cp .env.docker .env.local
# Edit .env.local with production API key

# 3. Build and start
./docker.sh build prod
./docker.sh start prod

# 4. Verify
./docker.sh status
./docker.sh logs prod
```

---

## Troubleshooting

### Container won't start
```bash
# Check logs
./docker.sh logs dev

# Common causes:
# 1. .env.local missing → run: cp .env.docker .env.local
# 2. API_KEY invalid → edit .env.local
# 3. Port 3000 in use → change in docker-compose.yml
```

### Hot reload not working (dev)
```bash
# Ensure volumes mounted correctly
docker-compose --profile dev ps
# STATUS should show "Up"

# Restart container
./docker.sh restart dev

# Check Vite HMR logs
./docker.sh logs dev | grep -i hmr
```

### Health check failing
```bash
# View health status
docker inspect portfolio-dev --format='{{.State.Health.Status}}'

# Check logs for errors
./docker.sh logs dev

# May indicate missing dependencies or API issues
```

### Build fails with "Cannot find module"
```bash
# Clear Docker cache and rebuild
./docker.sh clean all
./docker.sh build dev
```

### Port already in use
```bash
# Option 1: Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Option 2: Use different port in docker-compose.yml
# Change "3000:3000" to "3001:3000"
```

---

## Cleanup

### Remove Containers (Stops them first)
```bash
./docker.sh clean
```

### Remove Everything (Containers + Images + Volumes)
```bash
./docker.sh clean all
```

### Manual Docker Cleanup
```bash
# Remove unused containers
docker container prune

# Remove unused images
docker image prune

# Remove unused volumes
docker volume prune

# Remove everything (dangerous!)
docker system prune -a
```

---

## Next Steps

1. ✅ Created Docker configuration
2. ✅ Set up Docker Compose with dev/prod profiles
3. ✅ Created utility script (`docker.sh`)
4. ⚠️ **Required**: Create `.env.local` from `.env.docker` and add your `GEMINI_API_KEY`
5. Run: `./docker.sh start dev` to begin development

---

## Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- [Alpine Linux](https://alpinelinux.org/)
- [Node.js Docker Best Practices](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)
