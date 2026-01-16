# 🚀 Running AYLF Community Application

## Quick Start Guide

### Option 1: Using Docker (Recommended - Easiest)

#### Step 1: Install Docker Desktop
- Download from: https://www.docker.com/products/docker-desktop
- Install and start Docker Desktop
- Wait for Docker to fully start (whale icon in system tray)

#### Step 2: Start Database Services
```bash
docker-compose up -d
```

This will start:
- PostgreSQL (port 5432)
- Redis (port 6379)
- MinIO (ports 9000, 9001)

#### Step 3: Setup Database
```bash
cd packages/database
npm run db:generate
npm run db:migrate
cd ../..
```

#### Step 4: Start Application
```bash
npm run dev
```

#### Step 5: Open Browser
Visit: **http://localhost:3000**

---

### Option 2: Using Local Services

If you prefer not to use Docker:

#### Install PostgreSQL
- Download: https://www.postgresql.org/download/windows/
- Install and start PostgreSQL service
- Create database: `aylf_community`
- Update `.env` with your connection string:
  ```
  DATABASE_URL=postgresql://username:password@localhost:5432/aylf_community
  ```

#### Install Redis (Optional for MVP)
- Download: https://github.com/microsoftarchive/redis/releases
- Or use Redis for Windows
- Update `.env`:
  ```
  REDIS_URL=redis://localhost:6379
  ```

#### Then continue with Steps 3-5 above

---

## What's Running

Once started, you'll have:

| Service | URL | Description |
|---------|-----|-------------|
| **Web App** | http://localhost:3000 | Main application |
| Auth Service | http://localhost:4001 | Authentication API |
| Community Service | http://localhost:4002 | Spaces, Posts, Comments API |
| PostgreSQL | localhost:5432 | Database |
| Redis | localhost:6379 | Cache (optional) |
| MinIO Console | http://localhost:9001 | File storage admin |

---

## Troubleshooting

### Docker Not Starting?
- Make sure Docker Desktop is running
- Check system requirements
- Try restarting Docker Desktop

### Database Connection Errors?
- Verify Docker containers are running: `docker-compose ps`
- Check PostgreSQL is accessible on port 5432
- Verify `.env` file has correct DATABASE_URL

### Port Already in Use?
- Stop other services using ports 3000, 4001, 4002, 5432, 6379
- Or change ports in `.env` and `docker-compose.yml`

### Services Won't Start?
- Check logs: `npm run dev` will show errors
- Ensure all dependencies installed: `npm install`
- Verify Node.js version: `node --version` (needs 20+)

---

## First Time Setup

If this is your first time running:

1. **Install Docker Desktop** (if using Docker)
2. **Create .env file** (already created)
3. **Install dependencies** (already installed)
4. **Start database**: `docker-compose up -d`
5. **Run migrations**: `cd packages/database && npm run db:migrate`
6. **Start app**: `npm run dev`

---

## Stop the Application

Press `Ctrl+C` in the terminal running `npm run dev`

To stop database services:
```bash
docker-compose down
```

---

## Need Help?

- Check [SETUP.md](./SETUP.md) for detailed setup
- Review [QUICK_START.md](./QUICK_START.md) for quick guide
- See [README.md](./README.md) for overview

---

**Current Status**: Services are starting in the background.  
**Note**: Docker is required for database services.

