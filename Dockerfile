# ── Stage 1: Build ───────────────────────────────────────────────────────────
FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy dependency manifests first (for better Docker layer caching)
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy the rest of the application source code
COPY . .

# Expose the port the app listens on
EXPOSE 3000

# Run the application
CMD ["node", "index.js"]
