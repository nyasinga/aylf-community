# AYLF Community - Deployment Guide

## Production Deployment Checklist

This guide covers deploying AYLF Community to production environments.

---

## Prerequisites

- [ ] All code is tested and working locally
- [ ] Database migrations are ready
- [ ] Environment variables configured
- [ ] SSL certificates obtained
- [ ] Domain name configured
- [ ] Production server/hosting selected

---

## 1. Environment Setup

### Production Environment Variables

Create `.env.production` files for each service:

#### Root `.env.production`
```env
NODE_ENV=production

# Database
DATABASE_URL=postgresql://user:password@prod-db-host:5432/aylf_community?sslmode=require

# Redis
REDIS_URL=redis://prod-redis-host:6379
REDIS_PASSWORD=your-redis-password

# JWT Secrets (USE STRONG RANDOM SECRETS!)
JWT_SECRET=your-production-jwt-secret-min-32-chars
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your-production-refresh-secret-min-32-chars
JWT_REFRESH_EXPIRES_IN=7d

# Email
SENDGRID_API_KEY=your-sendgrid-api-key
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
SENDGRID_FROM_NAME=AYLF Community

# File Storage (AWS S3)
AWS_S3_BUCKET=aylf-community-prod
AWS_S3_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key

# Payment
STRIPE_SECRET_KEY=sk_live_your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=pk_live_your-stripe-publishable-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret

# CDN
CLOUDFLARE_ZONE_ID=your-cloudflare-zone-id
CLOUDFLARE_API_TOKEN=your-cloudflare-api-token

# Monitoring
SENTRY_DSN=your-sentry-dsn
SENTRY_ENVIRONMENT=production
```

---

## 2. Database Setup

### Production Database Migration

```bash
# Set production DATABASE_URL
export DATABASE_URL="your-production-database-url"

# Generate Prisma Client
cd packages/database
npm run db:generate

# Run migrations
npm run db:migrate -- --name production

# Verify migration
npm run db:studio  # Check schema is correct
```

### Database Backup Strategy

Set up automated backups:
```bash
# Daily backups (example script)
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql
```

---

## 3. Build Applications

### Build All Services

```bash
# Install all dependencies
npm install

# Build all services
npm run build

# Or build individually:
npm run build --workspace=services/auth-service
npm run build --workspace=services/community-service
npm run build --workspace=apps/web
```

### Build Outputs

- `services/*/dist` - Compiled NestJS services
- `apps/web/.next` - Next.js production build
- `packages/*/dist` - Compiled shared packages

---

## 4. Deployment Options

### Option A: Docker Deployment (Recommended)

#### Create Production Dockerfile

**Dockerfile (for services)**
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY . .
RUN npm ci
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
EXPOSE 4000
CMD ["node", "dist/main.js"]
```

#### Docker Compose for Production

**docker-compose.prod.yml**
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: aylf_community
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - aylf-network

  redis:
    image: redis:7-alpine
    command: redis-server --requirepass ${REDIS_PASSWORD}
    volumes:
      - redis_data:/data
    networks:
      - aylf-network

  auth-service:
    build:
      context: ./services/auth-service
      dockerfile: Dockerfile
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
      - JWT_SECRET=${JWT_SECRET}
    ports:
      - "4001:4001"
    networks:
      - aylf-network
    depends_on:
      - postgres

  community-service:
    build:
      context: ./services/community-service
      dockerfile: Dockerfile
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
      - JWT_SECRET=${JWT_SECRET}
    ports:
      - "4002:4002"
    networks:
      - aylf-network
    depends_on:
      - postgres

  web:
    build:
      context: ./apps/web
      dockerfile: Dockerfile
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
      - NEXT_PUBLIC_COMMUNITY_API_URL=${NEXT_PUBLIC_COMMUNITY_API_URL}
    ports:
      - "3000:3000"
    networks:
      - aylf-network
    depends_on:
      - auth-service
      - community-service

volumes:
  postgres_data:
  redis_data:

networks:
  aylf-network:
    driver: bridge
```

---

### Option B: Cloud Platform Deployment

#### AWS Deployment

**Services (ECS/EKS)**
- Deploy services to ECS or EKS
- Use RDS for PostgreSQL
- Use ElastiCache for Redis
- Use S3 for file storage
- Use CloudFront for CDN

**Web App (Vercel/Netlify)**
- Deploy Next.js app to Vercel
- Configure environment variables
- Set up custom domain
- Enable SSL

#### Vercel Deployment (Web App)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd apps/web
vercel --prod

# Configure environment variables in Vercel dashboard
```

**Environment Variables in Vercel:**
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_COMMUNITY_API_URL`
- All other required env vars

---

## 5. Server Deployment

### Using PM2 (Process Manager)

```bash
# Install PM2
npm install -g pm2

# Start services
pm2 start services/auth-service/dist/main.js --name auth-service
pm2 start services/community-service/dist/main.js --name community-service
pm2 start apps/web/.next/standalone/server.js --name web

# Save PM2 configuration
pm2 save
pm2 startup
```

### Using Systemd

Create systemd service files for each service:

**/etc/systemd/system/aylf-auth.service**
```ini
[Unit]
Description=AYLF Auth Service
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/aylf-community/services/auth-service
ExecStart=/usr/bin/node dist/main.js
Restart=always
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

---

## 6. SSL & Domain Setup

### Using Let's Encrypt (Nginx)

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api/auth {
        proxy_pass http://localhost:4001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }

    location /api/community {
        proxy_pass http://localhost:4002;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }
}
```

### Obtain SSL Certificate

```bash
sudo certbot --nginx -d yourdomain.com
```

---

## 7. Monitoring & Logging

### Set Up Monitoring

1. **Sentry** (Error Tracking)
   - Configure production DSN
   - Set up alerts
   - Track errors in real-time

2. **Application Monitoring**
   - Set up health check endpoints
   - Configure uptime monitoring
   - Set up alerts

3. **Logging**
   - Configure centralized logging
   - Set up log aggregation
   - Monitor error rates

---

## 8. Security Hardening

### Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT secrets (min 32 chars)
- [ ] Enable SSL/TLS everywhere
- [ ] Configure CORS properly
- [ ] Set up firewall rules
- [ ] Enable rate limiting
- [ ] Set up DDoS protection
- [ ] Regular security updates
- [ ] Database backups automated
- [ ] Secrets management (AWS Secrets Manager/HashiCorp Vault)

---

## 9. Performance Optimization

### Backend

- [ ] Enable database connection pooling
- [ ] Configure Redis caching
- [ ] Set up CDN for static assets
- [ ] Enable compression (gzip)
- [ ] Optimize database queries
- [ ] Enable response caching

### Frontend

- [ ] Enable Next.js static generation where possible
- [ ] Optimize images
- [ ] Enable browser caching
- [ ] Minify JavaScript/CSS
- [ ] Set up CDN for assets

---

## 10. Post-Deployment

### Verify Deployment

1. **Health Checks**
   - Visit `/health` endpoints
   - Check all services are running
   - Verify database connectivity

2. **Functionality Tests**
   - Register new user
   - Create space
   - Create post
   - Add comment
   - Test all flows

3. **Performance Tests**
   - Check page load times
   - Test API response times
   - Monitor error rates

### Monitoring Setup

- [ ] Set up uptime monitoring
- [ ] Configure error alerts
- [ ] Set up performance monitoring
- [ ] Configure log aggregation

---

## 11. Scaling Considerations

### Horizontal Scaling

- Use load balancer for services
- Database read replicas
- Redis cluster for high availability
- CDN for static assets

### Vertical Scaling

- Increase server resources as needed
- Optimize database performance
- Monitor resource usage

---

## 12. Backup & Recovery

### Database Backups

```bash
# Automated daily backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump $DATABASE_URL | gzip > /backups/aylf_community_$DATE.sql.gz

# Keep last 30 days
find /backups -name "aylf_community_*.sql.gz" -mtime +30 -delete
```

### File Backups

- Enable S3 versioning
- Set up cross-region replication
- Regular backup verification

---

## Quick Deployment Commands

```bash
# 1. Build everything
npm run build

# 2. Run migrations
cd packages/database
npm run db:migrate

# 3. Start services (choose one):
# Option A: Docker
docker-compose -f docker-compose.prod.yml up -d

# Option B: PM2
pm2 start ecosystem.config.js

# Option C: Systemd
sudo systemctl start aylf-auth aylf-community aylf-web
```

---

## Environment-Specific Configs

### Staging Environment
- Use staging database
- Test all features
- Verify integrations
- Performance testing

### Production Environment
- Production database
- SSL enabled
- Monitoring active
- Backups configured
- Security hardened

---

## Rollback Procedure

If deployment fails:

1. **Database Rollback**
   ```bash
   npm run db:migrate -- --rollback
   ```

2. **Service Rollback**
   ```bash
   # PM2
   pm2 restart all --update-env
   
   # Docker
   docker-compose -f docker-compose.prod.yml down
   docker-compose -f docker-compose.prod.yml up -d
   ```

3. **Frontend Rollback**
   - Revert to previous deployment in Vercel/Netlify
   - Or restart service with previous build

---

## Support & Maintenance

### Regular Tasks

- [ ] Monitor error logs daily
- [ ] Review performance metrics weekly
- [ ] Update dependencies monthly
- [ ] Security audit quarterly
- [ ] Database optimization monthly

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Production Deployment Guide

