#!/bin/bash
# Docker utility script for development and production

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Functions
print_header() {
  echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
  echo -e "${BLUE}$1${NC}"
  echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
}

print_success() {
  echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
  echo -e "${RED}✗ $1${NC}"
}

print_info() {
  echo -e "${YELLOW}ℹ $1${NC}"
}

# Check if .env.local exists
check_env() {
  if [ ! -f .env.local ]; then
    print_error ".env.local not found"
    print_info "Creating .env.local from .env.docker template..."
    cp .env.docker .env.local
    print_info "Please update .env.local with your GEMINI_API_KEY"
    return 1
  fi
  return 0
}

# Build images
build() {
  print_header "Building Docker Images"
  
  if [ "$1" == "dev" ]; then
    print_info "Building development image..."
    docker build -f Dockerfile.dev -t portfolio-dev:latest .
    print_success "Development image built"
  elif [ "$1" == "prod" ]; then
    print_info "Building production image..."
    docker build -f Dockerfile -t portfolio-prod:latest .
    print_success "Production image built"
  else
    print_info "Building both images..."
    docker build -f Dockerfile.dev -t portfolio-dev:latest .
    docker build -f Dockerfile -t portfolio-prod:latest .
    print_success "All images built"
  fi
}

# Start containers
start() {
  check_env || return 1
  
  print_header "Starting Docker Containers"
  
  if [ "$1" == "dev" ]; then
    print_info "Starting development environment..."
    docker-compose --profile dev up -d
    print_success "Development server running on http://localhost:3000"
  elif [ "$1" == "prod" ]; then
    print_info "Starting production environment..."
    docker-compose --profile prod up -d
    print_success "Production server running on http://localhost:3000"
  else
    print_info "Starting development environment..."
    docker-compose --profile dev up -d
    print_success "Development server running on http://localhost:3000"
  fi
  
  sleep 2
  docker-compose ps
}

# Stop containers
stop() {
  print_header "Stopping Docker Containers"
  
  docker-compose down
  print_success "All containers stopped"
}

# View logs
logs() {
  print_header "Docker Logs"
  
  if [ "$1" == "dev" ]; then
    docker-compose logs -f dev
  elif [ "$1" == "prod" ]; then
    docker-compose logs -f prod
  else
    docker-compose logs -f
  fi
}

# Clean up
clean() {
  print_header "Cleaning Up Docker Resources"
  
  print_info "Stopping containers..."
  docker-compose down
  
  if [ "$1" == "all" ]; then
    print_info "Removing all containers..."
    docker container prune -f
    
    print_info "Removing all images..."
    docker rmi -f portfolio-dev:latest portfolio-prod:latest 2>/dev/null || true
    
    print_info "Removing all volumes..."
    docker volume prune -f
    
    print_success "All Docker resources cleaned"
  else
    print_success "Containers stopped"
  fi
}

# Show status
status() {
  print_header "Docker Container Status"
  docker-compose ps
}

# Show help
help() {
  cat << EOF
${BLUE}Portfolio Docker Utility Script${NC}

${GREEN}Usage:${NC}
  ./docker.sh [COMMAND] [OPTIONS]

${GREEN}Commands:${NC}
  build [dev|prod]      Build Docker images (default: both)
  start [dev|prod]      Start containers (default: dev)
  stop                  Stop all containers
  restart [dev|prod]    Restart containers
  logs [dev|prod]       View container logs
  status                Show container status
  clean [all]           Clean up containers (all: also removes images)
  shell [dev|prod]      Open shell in container
  help                  Show this help message

${GREEN}Examples:${NC}
  ./docker.sh build dev          Build development image
  ./docker.sh start prod         Start production environment
  ./docker.sh logs dev           View development logs
  ./docker.sh clean all          Remove all Docker resources

EOF
}

# Restart containers
restart() {
  print_header "Restarting Containers"
  
  if [ "$1" == "dev" ]; then
    docker-compose --profile dev restart
    print_success "Development environment restarted"
  elif [ "$1" == "prod" ]; then
    docker-compose --profile prod restart
    print_success "Production environment restarted"
  else
    docker-compose restart
    print_success "All containers restarted"
  fi
}

# Shell access
shell() {
  local service="$1"
  [ -z "$service" ] && service="dev"
  
  print_info "Opening shell in $service container..."
  docker-compose exec "$service" /bin/sh
}

# Main script
if [ $# -eq 0 ]; then
  help
  exit 0
fi

case "$1" in
  build)
    build "$2"
    ;;
  start)
    start "$2"
    ;;
  stop)
    stop
    ;;
  restart)
    restart "$2"
    ;;
  logs)
    logs "$2"
    ;;
  status)
    status
    ;;
  clean)
    clean "$2"
    ;;
  shell)
    shell "$2"
    ;;
  help)
    help
    ;;
  *)
    print_error "Unknown command: $1"
    help
    exit 1
    ;;
esac
