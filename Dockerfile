
# ==========================================
# Stage 1: Build React Application
# ==========================================
FROM node:22-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy React source code
COPY . .

ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

# Build React application
RUN npm run build

# ==========================================
# Stage 2: Serve using Nginx
# ==========================================
FROM nginx:alpine AS final

# Remove default Nginx configuration
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy React build files to Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Application port
EXPOSE 10000

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
