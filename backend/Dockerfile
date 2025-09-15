# Production Dockerfile for Express backend
FROM node:20-alpine

# Create app directory
WORKDIR /app

# Install dependencies first for better caching
COPY package*.json ./
RUN npm ci --only=production || npm install --production

# Copy source code
COPY . .

# Environment
ENV NODE_ENV=production
ENV PORT=5000

# Expose port
EXPOSE 5000

# Start the server
CMD ["node", "server.js"]
