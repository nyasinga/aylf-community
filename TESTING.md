# AYLF Community - Testing Guide

## Testing Overview

This document provides guidelines for testing the AYLF Community platform.

---

## Manual Testing Checklist

### Authentication Flow

- [ ] **Registration**
  - [ ] Register with valid email and password
  - [ ] Register with existing email (should fail)
  - [ ] Register with invalid email format
  - [ ] Register with weak password
  - [ ] Register and verify auto-login

- [ ] **Login**
  - [ ] Login with correct credentials
  - [ ] Login with incorrect password
  - [ ] Login with non-existent email
  - [ ] Verify token is stored
  - [ ] Verify redirect after login

- [ ] **Password Reset**
  - [ ] Request password reset
  - [ ] Reset password with valid token
  - [ ] Reset password with expired token
  - [ ] Verify email received

- [ ] **Session Management**
  - [ ] Access protected route while logged in
  - [ ] Access protected route while logged out (should redirect)
  - [ ] Logout and verify session cleared
  - [ ] Refresh token functionality

### Community Spaces

- [ ] **Create Space**
  - [ ] Create space with valid data
  - [ ] Create space with duplicate slug
  - [ ] Verify space appears in listing
  - [ ] Verify space detail page works

- [ ] **View Spaces**
  - [ ] List all public spaces
  - [ ] View space by slug
  - [ ] View space detail with posts
  - [ ] Verify space statistics display

- [ ] **Edit/Delete Space**
  - [ ] Edit own space
  - [ ] Try to edit other's space (should fail)
  - [ ] Delete space
  - [ ] Verify space is removed

### Posts

- [ ] **Create Post**
  - [ ] Create post in space
  - [ ] Create post with valid title and content
  - [ ] Create post with empty content (should fail)
  - [ ] Verify post appears in space

- [ ] **View Posts**
  - [ ] View posts in space listing
  - [ ] View individual post detail
  - [ ] Verify view count increments
  - [ ] Verify post metadata displays

- [ ] **Edit/Delete Post**
  - [ ] Edit own post
  - [ ] Try to edit other's post (should fail)
  - [ ] Delete post
  - [ ] Verify post is removed

### Comments

- [ ] **Create Comment**
  - [ ] Add comment to post
  - [ ] Add reply to comment (threaded)
  - [ ] Verify comment appears
  - [ ] Verify comment count updates

- [ ] **View Comments**
  - [ ] View all comments on post
  - [ ] View threaded replies
  - [ ] Verify comment author info

- [ ] **Edit/Delete Comment**
  - [ ] Edit own comment
  - [ ] Delete own comment
  - [ ] Try to delete other's comment (should fail)

### UI/UX Testing

- [ ] **Responsive Design**
  - [ ] Test on desktop (1920x1080)
  - [ ] Test on tablet (768px)
  - [ ] Test on mobile (375px)
  - [ ] Verify all buttons/forms work on mobile

- [ ] **Navigation**
  - [ ] Navigate between all pages
  - [ ] Verify breadcrumbs work
  - [ ] Verify header navigation
  - [ ] Test back button behavior

- [ ] **Forms**
  - [ ] Test form validation
  - [ ] Test error messages
  - [ ] Test loading states
  - [ ] Test success states

---

## API Testing

### Using cURL

#### Register User
```bash
curl -X POST http://localhost:4001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'
```

#### Login
```bash
curl -X POST http://localhost:4001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### Create Space
```bash
curl -X POST http://localhost:4002/spaces \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Test Space",
    "description": "A test community space"
  }'
```

#### Get Spaces
```bash
curl http://localhost:4002/spaces
```

---

## Automated Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Structure

```
services/
  auth-service/
    src/
      auth/
        auth.service.spec.ts
        auth.controller.spec.ts
  community-service/
    src/
      spaces/
        spaces.service.spec.ts
      posts/
        posts.service.spec.ts
```

---

## Performance Testing

### Load Testing with k6

```javascript
// load-test.js
import http from 'k6/http';
import { check } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 100 },
    { duration: '3m', target: 100 },
    { duration: '1m', target: 0 },
  ],
};

export default function () {
  const res = http.get('http://localhost:4002/spaces');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
}
```

Run with:
```bash
k6 run load-test.js
```

---

## Security Testing

### Checklist

- [ ] SQL injection prevention (tested via Prisma)
- [ ] XSS prevention
- [ ] CSRF protection
- [ ] Authentication bypass attempts
- [ ] Authorization checks
- [ ] Rate limiting
- [ ] Input validation
- [ ] Secure password storage

---

## Browser Testing

### Supported Browsers

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

### Test Matrix

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Login | ✅ | ✅ | ✅ | ✅ |
| Register | ✅ | ✅ | ✅ | ✅ |
| Create Space | ✅ | ✅ | ✅ | ✅ |
| Create Post | ✅ | ✅ | ✅ | ✅ |
| Comments | ✅ | ✅ | ✅ | ✅ |

---

## Mobile Testing

### Test on Real Devices

- [ ] iOS Safari
- [ ] Android Chrome
- [ ] Responsive layouts
- [ ] Touch interactions
- [ ] Mobile navigation

---

## Test Data

### Sample Test Users

```javascript
const testUsers = [
  {
    email: 'admin@test.com',
    password: 'password123',
    role: 'admin'
  },
  {
    email: 'user@test.com',
    password: 'password123',
    role: 'member'
  }
];
```

---

## Bug Reporting

When reporting bugs, include:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser/device info
- Screenshots if applicable
- Error messages/console logs

---

**Testing Status**: Manual testing recommended  
**Automated Tests**: To be implemented in Phase 2  
**Load Testing**: Recommended before production launch

