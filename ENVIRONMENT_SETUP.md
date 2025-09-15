# Environment Setup Guide

## Backend Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
# Database Configuration
MONGO_URI=mongodb://localhost:27017/task-manager

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here

# Admin Configuration
ADMIN_INVITE_TOKEN=your-admin-invite-token-here

# Client Configuration
CLIENT_URL=http://localhost:5173

# Server Configuration
PORT=5000
NODE_ENV=development

# Rate Limiting (optional)
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# File Upload (optional)
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif,application/pdf

# CORS Configuration (optional)
CORS_ORIGIN=http://localhost:5173
```

## Frontend Environment Variables

Create a `.env` file in the `frontend/Task-Manager` directory with the following variables:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000

# App Configuration
VITE_APP_NAME=Task Manager
VITE_APP_VERSION=1.0.0

# Feature Flags (optional)
VITE_ENABLE_TIME_TRACKING=true
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_DARK_MODE=true
```

## Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your actual values
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend/Task-Manager
npm install
cp .env.example .env
# Edit .env with your actual values
npm run dev
```

### 3. Database Setup
1. Install MongoDB locally or use MongoDB Atlas
2. Update `MONGO_URI` in backend `.env` file
3. The application will automatically create collections on first run

### 4. Production Setup
1. Set `NODE_ENV=production`
2. Use strong, unique values for `JWT_SECRET` and `ADMIN_INVITE_TOKEN`
3. Update `CLIENT_URL` to your production domain
4. Configure proper CORS settings
5. Set up proper database credentials

## Security Notes

- **JWT_SECRET**: Use a strong, random string (at least 32 characters)
- **ADMIN_INVITE_TOKEN**: Use a unique token for admin registration
- **MONGO_URI**: Use proper authentication and network security
- **CORS_ORIGIN**: Restrict to your actual domain in production

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check if MongoDB is running
   - Verify MONGO_URI format
   - Check network connectivity

2. **JWT Token Error**
   - Ensure JWT_SECRET is set
   - Check token expiration
   - Verify token format

3. **CORS Error**
   - Check CLIENT_URL setting
   - Verify frontend URL matches CORS_ORIGIN
   - Check browser console for specific errors

4. **File Upload Error**
   - Check file size limits
   - Verify file type restrictions
   - Check uploads directory permissions
