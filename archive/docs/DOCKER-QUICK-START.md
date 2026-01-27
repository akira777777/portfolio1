# Docker Quick Start

## 30-Second Setup

```bash
# 1. Copy environment file
cp .env.docker .env.local

# 2. Edit .env.local - add your GEMINI_API_KEY
# nano .env.local

# 3. Make script executable (Linux/Mac)
chmod +x docker.sh

# 4. Start development environment
./docker.sh start dev

# 5. Open browser
# http://localhost:3000
```

## Windows Users (PowerShell)

```powershell
# Make script work in PowerShell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Or use docker-compose directly
docker-compose --profile dev up -d
docker-compose logs -f dev
```

## One-Liners

```bash
# Start dev with default settings
docker-compose --profile dev up

# Start prod (optimized)
docker-compose --profile prod up -d && docker-compose logs -f prod

# Stop everything
docker-compose down

# View status
docker-compose ps
```

## Verify It Works

```bash
# Check container status
./docker.sh status

# Should show:
# NAME                COMMAND             STATUS
# portfolio-dev       npm run dev ...     Up (healthy)

# Check logs
./docker.sh logs dev

# Should show Vite dev server listening on http://0.0.0.0:3000
```

## Next: Full Documentation

See [DOCKER.md](./DOCKER.md) for complete guide.
