# Contributing to AYLF Community

Thank you for your interest in contributing to AYLF Community! This document provides guidelines for contributing.

---

## Development Workflow

### 1. Fork and Clone

```bash
# Fork the repository on GitHub
# Clone your fork
git clone https://github.com/your-username/aylf-community.git
cd aylf-community
```

### 2. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### 3. Make Changes

- Write clean, readable code
- Follow existing code style
- Add comments where necessary
- Update documentation if needed

### 4. Test Your Changes

```bash
# Run linting
npm run lint

# Run type checking
npm run type-check

# Test locally
npm run dev
```

### 5. Commit Changes

```bash
git add .
git commit -m "feat: add new feature description"
```

**Commit Message Format:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Test changes
- `chore:` - Other changes

### 6. Push and Create PR

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

---

## Code Style

### TypeScript

- Use TypeScript strict mode
- Define types explicitly
- Avoid `any` when possible
- Use interfaces for object shapes

### Naming Conventions

- **Variables/Functions**: `camelCase`
- **Components**: `PascalCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Files**: `kebab-case` or `PascalCase` for components

### Code Formatting

- Use Prettier (configured)
- Run `npm run format` before committing
- Maximum line length: 100 characters

---

## Testing

- Write tests for new features
- Ensure existing tests pass
- Test manually before submitting PR
- Document test scenarios

---

## Documentation

- Update README if needed
- Add JSDoc comments for functions
- Update API documentation
- Document environment variables

---

## Pull Request Process

1. Ensure all tests pass
2. Update documentation
3. Request review from maintainers
4. Address feedback
5. Squash commits if requested
6. Merge after approval

---

## Questions?

Feel free to open an issue or discussion for questions.

---

**Thank you for contributing! 🙏**

