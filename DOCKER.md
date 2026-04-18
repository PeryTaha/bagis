# 🐳 Docker Deployment Guide

Complete guide for running StellarCare with Docker.

## 🎯 Why Docker?

- ✅ **One Command Setup**: Everything runs with `docker-compose up`
- ✅ **Consistent Environment**: Works the same on any machine
- ✅ **Production-Ready**: Professional deployment setup
- ✅ **Local Stellar Node**: Your own Stellar testnet node
- ✅ **Easy Sharing**: Anyone can run your project instantly

## 📋 Prerequisites

### Install Docker

**Windows/Mac:**
- Download [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- Install and start Docker Desktop

**Linux:**
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
```

### Verify Installation

```bash
docker --version          # Should show v20.0+
docker-compose --version  # Should show v2.0+
```

## 🚀 Quick Start

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/stellarcare.git
cd stellarcare
```

### 2. Start Everything

```bash
# Start all services (Stellar node + Frontend)
docker-compose up -d

# View logs
docker-compose logs -f
```

### 3. Access Application

- **Frontend**: http://localhost:3000
- **Stellar Horizon API**: http://localhost:8000
- **Stellar Core**: http://localhost:11626

### 4. Stop Everything

```bash
docker-compose down
```

## 📊 What's Running?

### Service 1: Stellar Node
- **Container**: `stellarcare-stellar`
- **Image**: `stellar/quickstart:latest`
- **Purpose**: Local Stellar testnet node
- **Ports**: 8000 (Horizon), 11626 (Core)
- **Startup Time**: ~60 seconds

### Service 2: Frontend
- **Container**: `stellarcare-frontend`
- **Image**: Built from `frontend/Dockerfile`
- **Purpose**: Next.js web application
- **Port**: 3000
- **Startup Time**: ~10 seconds

## 🔧 Detailed Commands

### Start Services

```bash
# Start in foreground (see logs)
docker-compose up

# Start in background (detached)
docker-compose up -d

# Start only frontend
docker-compose up frontend

# Start only stellar node
docker-compose up stellar
```

### View Logs

```bash
# All services
docker-compose logs -f

# Only frontend
docker-compose logs -f frontend

# Only stellar
docker-compose logs -f stellar

# Last 100 lines
docker-compose logs --tail=100
```

### Stop Services

```bash
# Stop services (keep data)
docker-compose stop

# Stop and remove containers (keep data)
docker-compose down

# Stop and remove everything (including data)
docker-compose down -v
```

### Restart Services

```bash
# Restart all
docker-compose restart

# Restart only frontend
docker-compose restart frontend
```

### Rebuild

```bash
# Rebuild frontend after code changes
docker-compose build frontend

# Rebuild and restart
docker-compose up -d --build
```

## 🔍 Monitoring

### Check Status

```bash
# List running containers
docker-compose ps

# Check resource usage
docker stats
```

### Health Checks

```bash
# Frontend health
curl http://localhost:3000

# Stellar Horizon health
curl http://localhost:8000

# Detailed status
docker-compose ps
```

### Enter Container

```bash
# Enter frontend container
docker-compose exec frontend sh

# Enter stellar container
docker-compose exec stellar bash
```

## 🐛 Troubleshooting

### Problem: Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000  # Mac/Linux
netstat -ano | findstr :3000  # Windows

# Kill process or change port in docker-compose.yml
ports:
  - "3001:3000"  # Use 3001 instead
```

### Problem: Stellar Node Not Starting

```bash
# Check logs
docker-compose logs stellar

# Restart with fresh data
docker-compose down -v
docker-compose up stellar
```

### Problem: Frontend Can't Connect to Stellar

```bash
# Check if stellar is healthy
docker-compose ps

# Wait for stellar to be ready (60 seconds)
docker-compose logs -f stellar | grep "ready"

# Test connection
curl http://localhost:8000
```

### Problem: Out of Disk Space

```bash
# Check disk usage
docker system df

# Clean up
docker system prune -a
docker volume prune
```

### Problem: Build Fails

```bash
# Clear cache and rebuild
docker-compose build --no-cache frontend

# Check Dockerfile syntax
docker-compose config
```

## 📝 Environment Variables

Create `.env` file in root:

```env
# Contract ID (after deployment)
CONTRACT_ID=CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2KM

# Network (testnet or mainnet)
STELLAR_NETWORK=testnet

# Optional: Custom ports
FRONTEND_PORT=3000
HORIZON_PORT=8000
```

Use in docker-compose.yml:
```yaml
ports:
  - "${FRONTEND_PORT:-3000}:3000"
```

## 🎯 Production Deployment

### Build for Production

```bash
# Build optimized images
docker-compose -f docker-compose.prod.yml build

# Push to registry
docker tag stellarcare-frontend:latest yourusername/stellarcare:latest
docker push yourusername/stellarcare:latest
```

### Deploy to Cloud

**AWS ECS:**
```bash
# Use docker-compose.yml with ECS
ecs-cli compose up
```

**Google Cloud Run:**
```bash
gcloud run deploy stellarcare \
  --image gcr.io/project/stellarcare \
  --platform managed
```

**DigitalOcean:**
```bash
doctl apps create --spec docker-compose.yml
```

## 📊 Resource Requirements

### Minimum:
- **CPU**: 2 cores
- **RAM**: 4 GB
- **Disk**: 10 GB

### Recommended:
- **CPU**: 4 cores
- **RAM**: 8 GB
- **Disk**: 20 GB

### Stellar Node Alone:
- **RAM**: 2-3 GB
- **Disk**: 5 GB (grows over time)

## 🔐 Security

### Production Checklist:

- [ ] Use secrets management (not .env files)
- [ ] Enable HTTPS with reverse proxy
- [ ] Set up firewall rules
- [ ] Use non-root user in containers
- [ ] Scan images for vulnerabilities
- [ ] Enable Docker Content Trust
- [ ] Regular security updates

### Example with Nginx Reverse Proxy:

```yaml
services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - frontend
```

## 📈 Scaling

### Horizontal Scaling:

```yaml
services:
  frontend:
    deploy:
      replicas: 3
    # ... rest of config
```

### Load Balancer:

```yaml
services:
  loadbalancer:
    image: nginx:alpine
    ports:
      - "80:80"
    depends_on:
      - frontend
```

## 🎓 Learning Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Stellar Quickstart](https://github.com/stellar/quickstart)
- [Next.js Docker](https://nextjs.org/docs/deployment#docker-image)

## 💡 Tips & Tricks

### Speed Up Builds

```dockerfile
# Use layer caching
COPY package*.json ./
RUN npm ci
COPY . .
```

### Reduce Image Size

```dockerfile
# Use alpine images
FROM node:18-alpine

# Multi-stage builds
FROM node:18 AS builder
# ... build steps
FROM node:18-alpine AS runner
# ... copy only needed files
```

### Development vs Production

```bash
# Development (with hot reload)
docker-compose -f docker-compose.dev.yml up

# Production (optimized)
docker-compose -f docker-compose.prod.yml up
```

## 🆘 Support

If you encounter issues:

1. Check logs: `docker-compose logs -f`
2. Verify health: `docker-compose ps`
3. Restart: `docker-compose restart`
4. Clean start: `docker-compose down -v && docker-compose up`
5. Check GitHub Issues
6. Ask in Stellar Discord

## ✅ Success Checklist

After running `docker-compose up`, verify:

- [ ] Stellar node is healthy (check logs)
- [ ] Frontend is accessible at http://localhost:3000
- [ ] Horizon API responds at http://localhost:8000
- [ ] Freighter wallet can connect
- [ ] No error logs in `docker-compose logs`

---

**Ready to impress the judges!** 🚀

Your project now runs with a single command: `docker-compose up`
