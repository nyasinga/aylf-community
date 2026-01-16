# AYLF Community - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Node.js 20+ installed
- Docker Desktop installed and running

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Infrastructure
```bash
docker-compose up -d
```

This starts:
- PostgreSQL (port 5432)
- Redis (port 6379)
- MinIO (ports 9000, 9001)

### Step 3: Set Up Database
```bash
cd packages/database
npm install
npm run db:generate
npm run db:migrate
```

### Step 4: Configure Environment
Create `.env` files in:
- Root directory (for services)
- `apps/web` (for Next.js)

See `.env.example` for reference.

### Step 5: Start Development Servers

**Option A: Start All Services**
```bash
npm run dev
```

**Option B: Start Individually**
```bash
# Terminal 1: Auth Service
npm run dev --workspace=services/auth-service

# Terminal 2: Community Service
npm run dev --workspace=services/community-service

# Terminal 3: Web App
npm run dev --workspace=apps/web
```

### Step 6: Access the Application

- **Web App**: http://localhost:3000
- **Auth Service**: http://localhost:4001
- **Community Service**: http://localhost:4002
- **API Gateway**: http://localhost:4000

## 📱 What You Can Do Now

1. **Register a new account** at `/register`
2. **Login** at `/login`
3. **Create a community space** at `/spaces/new`
4. **Create posts** in your spaces
5. **Comment on posts**
6. **Browse all spaces** at `/spaces`

## 🎯 Current Features

✅ User authentication (register, login, logout)  
✅ Community spaces (create, browse, manage)  
✅ Posts (create, edit, delete, view)  
✅ Comments (create, reply, delete)  
✅ User dashboard  
✅ Protected routes  
✅ Responsive design  

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check if PostgreSQL is running
docker-compose ps

# Restart services
docker-compose restart postgres
```

### Port Already in Use
- Update ports in `docker-compose.yml`
- Update corresponding ports in `.env` files

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## 📚 Next Steps

- Read [SETUP.md](./SETUP.md) for detailed setup
- Check [DEVELOPMENT_STATUS.md](./DEVELOPMENT_STATUS.md) for current progress
- Review [docs/DEVELOPMENT_ROADMAP.md](./docs/DEVELOPMENT_ROADMAP.md) for upcoming features

---

**Happy Building! 🎉**

