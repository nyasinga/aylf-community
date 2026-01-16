# AYLF Community

> An all-in-one community platform for creators, organizations, and communities to build, manage, and monetize their online communities.

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green)](https://nodejs.org/)

## 🌟 Overview

AYLF Community is a modern, comprehensive community platform that combines discussions, courses, events, and monetization in a single, powerful solution. Built with cutting-edge technology, it enables creators and organizations to build engaged communities under their own brand.

### Key Features

- 💬 **Community Spaces** - Organized discussion forums with rich media support
- 📚 **Course Management** - Create and deliver structured learning experiences
- 🎪 **Events & Live Streaming** - Host webinars, workshops, and live events
- 💳 **Monetization** - Flexible subscription plans and payment processing
- 📱 **Native Mobile Apps** - iOS and Android applications
- 🎨 **Custom Branding** - Complete control over your community's look and feel
- 🔌 **API & Integrations** - REST and GraphQL APIs for extensibility
- 📊 **Analytics** - Comprehensive insights into engagement and revenue

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ LTS
- PostgreSQL 15+
- Redis 7+
- Docker and Docker Compose (for local development)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/aylf-community.git
cd aylf-community

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development services
docker-compose up -d

# Run database migrations
npm run migrate

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📁 Project Structure

```
aylf-community/
├── apps/
│   ├── web/                 # Web application (React)
│   ├── mobile/              # Mobile applications (React Native)
│   └── admin/               # Admin dashboard
├── services/
│   ├── api-gateway/         # API Gateway service
│   ├── auth-service/        # Authentication service
│   ├── community-service/   # Community features
│   ├── course-service/      # Course management
│   ├── event-service/       # Events and live streaming
│   ├── payment-service/     # Payment processing
│   └── notification-service/# Email and push notifications
├── packages/
│   ├── shared/              # Shared utilities and types
│   ├── database/            # Database schema and migrations
│   └── ui/                  # Shared UI components
├── docs/                    # Documentation
│   ├── PROJECT_PROPOSAL.md
│   ├── FEATURE_REQUIREMENTS.md
│   ├── COMPARISON_CIRCLE_SO.md
│   └── TECHNICAL_SPECIFICATION.md
├── infrastructure/          # Infrastructure as Code
│   └── terraform/
├── scripts/                 # Utility scripts
└── README.md
```

## 🏗️ Architecture

AYLF Community follows a **microservices architecture** pattern:

- **API Gateway**: Single entry point for all client requests
- **Microservices**: Independent, scalable services for each domain
- **Event-Driven**: Asynchronous communication via message queues
- **Cloud-Native**: Designed for horizontal scaling

See [Technical Specification](./docs/TECHNICAL_SPECIFICATION.md) for detailed architecture documentation.

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js 20+ with TypeScript
- **Framework**: NestJS
- **Database**: PostgreSQL 15+
- **Cache**: Redis 7+
- **Message Queue**: RabbitMQ / AWS SQS

### Frontend (Unified Cross-Platform)
- **Mobile (iOS & Android)**: React Native + Expo
- **Web**: Next.js 14+ with React Native Web
- **Code Reuse**: 70-80% shared code across platforms
- **Styling**: Tailwind CSS / NativeWind
- **State Management**: TanStack Query + Zustand (shared)
- **Architecture**: Monorepo (Turborepo) with shared packages

### Infrastructure
- **Containerization**: Docker + Kubernetes
- **Cloud**: AWS (EC2, RDS, S3, CloudFront)
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus + Grafana, Sentry

See [Technical Specification](./docs/TECHNICAL_SPECIFICATION.md) for complete technology details.

## 📚 Documentation

- [Project Proposal](./docs/PROJECT_PROPOSAL.md) - Overview, goals, and vision
- [Feature Requirements](./docs/FEATURE_REQUIREMENTS.md) - Complete feature list
- [Comparison with Circle.so](./docs/COMPARISON_CIRCLE_SO.md) - Competitive analysis
- [Cross-Platform Strategy](./docs/CROSS_PLATFORM_STRATEGY.md) - Unified tech stack for Web, iOS, and Android
- [Cost Breakdown](./docs/COST_BREAKDOWN.md) - Complete cost analysis (beyond hosting & domain)
- [Free Tools & Services](./docs/FREE_TOOLS_AND_SERVICES.md) - 100% free tools (excluding payment & email)
- [Development Roadmap](./docs/DEVELOPMENT_ROADMAP.md) - Detailed development phases and timeline
- [MVP Complete](./MVP_COMPLETE.md) - MVP features completed and ready to use
- [Quick Start](./QUICK_START.md) - Get started in 5 minutes
- [Design System](./docs/DESIGN_SYSTEM.md) - Brand colors, typography, and UI guidelines
- [Technical Specification](./docs/TECHNICAL_SPECIFICATION.md) - Architecture and implementation details

## 🧪 Development

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format

# Type checking
npm run type-check
```

### Database Migrations

```bash
# Create a new migration
npm run migrate:create --name migration_name

# Run migrations
npm run migrate

# Rollback last migration
npm run migrate:rollback
```

## 🚢 Deployment

### Environment Setup

1. Set up infrastructure using Terraform:
   ```bash
   cd infrastructure/terraform
   terraform init
   terraform plan
   terraform apply
   ```

2. Configure environment variables in your deployment platform

3. Deploy services using CI/CD pipeline or manually

### Production Checklist

- [ ] Environment variables configured
- [ ] Database backups enabled
- [ ] SSL certificates installed
- [ ] Monitoring and alerting configured
- [ ] CDN configured
- [ ] Security audit completed

## 🔐 Security

- **Authentication**: JWT with refresh tokens
- **Authorization**: Role-based access control (RBAC)
- **Encryption**: TLS 1.3 in transit, AES-256 at rest
- **Security Headers**: CSP, HSTS, X-Frame-Options
- **Rate Limiting**: Redis-based rate limiting
- **Dependency Scanning**: Automated vulnerability scanning

See [Security Architecture](./docs/TECHNICAL_SPECIFICATION.md#6-security-architecture) for details.

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by modern community platforms like Circle.so, Discord, and Mighty Networks
- Built with amazing open-source tools and libraries
- Community feedback and contributions

## 📞 Support

- **Documentation**: [docs.aylfcommunity.com](https://docs.aylfcommunity.com)
- **Issues**: [GitHub Issues](https://github.com/your-org/aylf-community/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/aylf-community/discussions)
- **Email**: support@aylfcommunity.com

## 🗺️ Roadmap

### Phase 1: Foundation (Q1-Q2 2024)
- Core authentication and user management
- Basic community spaces and discussions
- Initial course creation features
- Payment integration

### Phase 2: Core Features (Q3-Q4 2024)
- Advanced course features
- Events and live streaming
- Mobile applications
- Email marketing

### Phase 3: Enhancement (2025)
- Advanced analytics
- AI-powered features
- Marketplace functionality
- Additional integrations

See [Project Proposal](./docs/PROJECT_PROPOSAL.md) for detailed roadmap.

## 📊 Project Status

**Current Version**: 0.2.0 (Beta - MVP Features Complete!)

- [x] Project planning and documentation
- [x] Monorepo setup and configuration
- [x] Shared packages (colors, types, UI components)
- [x] Database schema (Prisma) - Complete
- [x] Docker Compose setup (PostgreSQL, Redis, MinIO)
- [x] API Gateway service (NestJS)
- [x] Auth Service (NestJS) - Complete with refresh tokens
- [x] Community Service (NestJS) - Spaces, Posts, Comments
- [x] Web app (Next.js) - Complete UI for MVP features
- [x] User authentication (register, login, logout)
- [x] Community spaces and discussions
- [x] Posts and comments system
- [x] User dashboard
- [ ] Course management (Next phase)
- [ ] Payment processing (Next phase)
- [ ] Mobile applications (Next phase)
- [ ] Production deployment

---

**Made with ❤️ by the AYLF Community Team**

