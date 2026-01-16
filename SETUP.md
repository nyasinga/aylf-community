# AYLF Community - Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 20+ LTS
- **npm** 10+ or **yarn**
- **Docker** and **Docker Compose** (for local development)
- **Git**

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Local Services (PostgreSQL, Redis, MinIO)

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port `5432`
- Redis on port `6379`
- MinIO on port `9000` (API) and `9001` (Console)

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration (defaults work for local development).

### 4. Set Up Database

```bash
# Generate Prisma Client
cd packages/database
npm run db:generate

# Run migrations
npm run db:migrate
```

### 5. Start Development Servers

From the root directory:

```bash
# Start all apps in development mode
npm run dev

# Or start individually:
npm run dev --workspace=apps/web
npm run dev --workspace=services/api-gateway
```

## Project Structure

```
aylf-community/
├── apps/              # Applications (web, mobile, admin)
├── services/          # Backend microservices
├── packages/          # Shared packages
│   ├── shared/        # Shared utilities and types
│   ├── ui/            # UI components
│   └── database/      # Database schema and migrations
├── docs/              # Documentation
└── infrastructure/    # Infrastructure as Code
```

## Available Scripts

### Root Level

- `npm run dev` - Start all apps in development mode
- `npm run build` - Build all apps
- `npm run test` - Run tests
- `npm run lint` - Lint all code
- `npm run format` - Format code with Prettier
- `npm run type-check` - Type check all TypeScript
- `npm run clean` - Clean all build artifacts

### Package Level

Each package/app can have its own scripts. Run with:

```bash
npm run <script> --workspace=<package-name>
```

## Database Setup

### Using Prisma

```bash
cd packages/database

# Create a new migration
npm run db:migrate

# Open Prisma Studio (database GUI)
npm run db:studio

# Push schema changes (development only)
npm run db:push
```

### Database URL

The default database URL is:
```
postgresql://aylf_user:aylf_password@localhost:5432/aylf_community
```

## Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Write code
   - Write tests
   - Update documentation

3. **Test your changes**
   ```bash
   npm run lint
   npm run type-check
   npm run test
   ```

4. **Commit and push**
   ```bash
   git add .
   git commit -m "feat: your feature description"
   git push origin feature/your-feature-name
   ```

5. **Create a Pull Request**
   - All PRs require review
   - CI checks must pass
   - Code must be formatted

## Troubleshooting

### Docker Issues

If services fail to start:

```bash
# Check service status
docker-compose ps

# View logs
docker-compose logs

# Restart services
docker-compose restart
```

### Database Connection Issues

1. Ensure Docker services are running: `docker-compose ps`
2. Check DATABASE_URL in `.env` file
3. Verify PostgreSQL is healthy: `docker-compose logs postgres`

### Port Conflicts

If ports are already in use:

1. Update ports in `docker-compose.yml`
2. Update corresponding port numbers in `.env` file

## Next Steps

- Read the [Development Roadmap](./docs/DEVELOPMENT_ROADMAP.md)
- Review [Technical Specification](./docs/TECHNICAL_SPECIFICATION.md)
- Check [Design System](./docs/DESIGN_SYSTEM.md) for UI guidelines

## Getting Help

- Check documentation in `/docs` folder
- Review existing code for patterns
- Ask questions in team chat/forum

---

**Happy Coding! 🚀**

