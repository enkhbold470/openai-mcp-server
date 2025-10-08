# JavaScript/Node.js MCP Server
FROM node:18-slim

# Set working directory
WORKDIR /app

# Install ca-certificates for HTTPS requests
RUN apt-get update && apt-get install -y ca-certificates && rm -rf /var/lib/apt/lists/*

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Expose port (if running in HTTP mode)
EXPOSE 8080

# Set non-sensitive environment variables
ENV PORT="8080"
ENV TRANSPORT="http"

# Run the Node.js application directly
CMD ["node", "main.js"]
