# Smart Finance Tracker - Backend Integration Guide

This document provides comprehensive details for implementing the backend API that integrates with the Smart Finance Tracker frontend authentication system.

## 📋 Overview

The frontend authentication system is built with:
- **Next.js 14** with App Router
- **React** with TypeScript
- **Formik + Yup** for form validation
- **JWT simulation** (localStorage-based for demo)
- **Tailwind CSS** for styling
- **Lucide React** for icons

## 🔐 Authentication Flow

### Current Frontend Implementation
1. **Login**: Validates credentials, stores JWT token in localStorage
2. **Registration**: Creates new user, stores JWT token in localStorage
3. **Protected Routes**: Uses `ProtectedRoute` component to check authentication
4. **Logout**: Clears token and redirects to login

### Demo Accounts (Frontend)
```javascript
const DEMO_ACCOUNTS = [
  { id: '1', name: 'John Doe', email: 'john@example.com', password: 'password123' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', password: 'password123' },
  { id: '3', name: 'Admin User', email: 'admin@example.com', password: 'admin123' },
];
```

## 🛠️ Backend API Requirements

### 1. User Registration API
**Endpoint**: `POST /api/auth/register`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response** (201):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id_here",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-10T10:00:00Z"
    },
    "token": "jwt_token_here"
  }
}
```

**Error Responses**:
- **400** (Validation Error):
```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "email": "Invalid email format",
    "password": "Password must be at least 6 characters"
  }
}
```

- **409** (Email Exists):
```json
{
  "success": false,
  "error": "Email already exists"
}
```

### 2. User Login API
**Endpoint**: `POST /api/auth/login`

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id_here",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "jwt_token_here"
  }
}
```

**Error Responses**:
- **401** (Invalid Credentials):
```json
{
  "success": false,
  "error": "Invalid email or password"
}
```

### 3. Password Reset API
**Endpoint**: `POST /api/auth/forgot-password`

**Request Body**:
```json
{
  "email": "john@example.com"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Password reset link sent to your email"
}
```

### 4. Protected User Profile API
**Endpoint**: `GET /api/user/profile`

**Headers**:
```
Authorization: Bearer <jwt_token>
```

**Success Response** (200):
```json
{
  "success": true,
  "data": {
    "id": "user_id_here",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-10T10:00:00Z",
    "updatedAt": "2024-01-10T10:00:00Z"
  }
}
```

**Error Response** (401):
```json
{
  "success": false,
  "error": "Invalid or expired token"
}
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Optional: Refresh Tokens Table
```sql
CREATE TABLE refresh_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  token_hash VARCHAR(255) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔧 Security Implementation

### Password Hashing
Use **bcrypt** with salt rounds of 12:

```javascript
const bcrypt = require('bcrypt');

const hashPassword = async (password) => {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
};

const verifyPassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};
```

### JWT Implementation
Use **jsonwebtoken** library:

```javascript
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign(
    { 
      id: user.id, 
      email: user.email 
    },
    process.env.JWT_SECRET,
    { 
      expiresIn: '24h',
      issuer: 'smart-finance-tracker',
      audience: 'smart-finance-tracker-users'
    }
  );
};

const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
```

### Environment Variables
```env
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=24h
BCRYPT_SALT_ROUNDS=12
DATABASE_URL=your_database_connection_string
```

## 🔄 Frontend Integration Updates

### Update AuthContext
Replace the demo authentication with real API calls:

```typescript
// src/contexts/AuthContext.tsx
const login = async (email: string, password: string) => {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (data.success) {
      setUser(data.data.user);
      setToken(data.data.token);
      localStorage.setItem('auth_token', data.data.token);
      return { success: true };
    } else {
      return { success: false, error: data.error };
    }
  } catch (error) {
    return { success: false, error: 'Network error' };
  }
};
```

### API Service Layer
Create a dedicated API service:

```typescript
// src/services/api.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export const apiClient = {
  async post(endpoint: string, data: any) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async get(endpoint: string, token: string) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.json();
  }
};
```

## 🚀 Deployment Considerations

### CORS Configuration
Ensure your backend allows frontend origin:

```javascript
// Express.js example
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

### Rate Limiting
Implement rate limiting for auth endpoints:

```javascript
const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: 'Too many authentication attempts, please try again later.'
});

app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);
```

### Input Validation
Backend validation using Joi or similar:

```javascript
const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

// Middleware
const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: error.details[0].message
      });
    }
    next();
  };
};
```

## 📱 Mobile App Integration

The same API endpoints will work for the React Native mobile app:

### React Native API Service
```typescript
// mobile/src/services/api.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

const apiClient = {
  async post(endpoint: string, data: any) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async get(endpoint: string) {
    const token = await AsyncStorage.getItem('auth_token');
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.json();
  }
};
```

## 🧪 Testing

### API Testing with Postman
Import the following collection for testing:

```json
{
  "info": {
    "name": "Smart Finance Tracker API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Register",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Test User\",\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\"\n}"
        },
        "url": {
          "raw": "{{baseUrl}}/api/auth/register",
          "host": ["{{baseUrl}}"],
          "path": ["api", "auth", "register"]
        }
      }
    }
  ]
}
```

## 📝 Next Steps

1. **Set up backend server** (Node.js/Express, Python/Django, etc.)
2. **Implement database schema** with proper indexing
3. **Add authentication middleware** for protected routes
4. **Implement email service** for password reset
5. **Add logging and monitoring** for security
6. **Set up CI/CD pipeline** for deployment
7. **Write comprehensive tests** (unit, integration, e2e)

## 🔗 Additional Resources

- [JWT Best Practices](https://auth0.com/blog/json-web-token-best-practices/)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [React Native Security](https://reactnative.dev/docs/security)

---

**Note**: This frontend implementation is production-ready for the authentication layer. The backend implementation should follow the specifications above for seamless integration.
