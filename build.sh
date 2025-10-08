#!/bin/bash

# Build script for JavaScript/Node.js MCP server binary
# Usage: ./build.sh

set -e

echo "Building JavaScript/Node.js MCP Server Binary..."

# Create bin directory if it doesn't exist
mkdir -p bin

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Check if pkg is installed globally, if not install it
if ! command -v pkg &> /dev/null; then
    echo "Installing pkg globally..."
    npm install -g pkg
fi

# Build the binary
pkg main.js --targets node18-linux-x64 --output bin/mcp-server --no-warnings --compress GZip

# Make binary executable
chmod +x bin/mcp-server

# Get current directory path
CURRENT_DIR=$(pwd)

# Update mcp-stdio.json with current directory
if [ -f "mcp-stdio.json" ]; then
    echo "Updating mcp-stdio.json with current directory: $CURRENT_DIR"
    sed -i.bak "s|\"/path/to/your/javascript/mcp/server/directory\"|\"$CURRENT_DIR\"|g" mcp-stdio.json
    sed -i.bak "s|\"node\"|\"$CURRENT_DIR/node\"|g" mcp-stdio.json
    sed -i.bak "s|\"main.js\"|\"$CURRENT_DIR/main.js\"|g" mcp-stdio.json
    rm -f mcp-stdio.json.bak
    echo "mcp-stdio.json updated successfully!"
else
    echo "mcp-stdio.json not found, creating with current directory: $CURRENT_DIR"
    cat > mcp-stdio.json << EOF
{
  "mcpServers": {
    "mcp-server-stdio": {
      "command": "node",
      "args": ["$CURRENT_DIR/main.js"],
      "env": {
        "API_BASE_URL": "https://your.api.url",
        "BEARER_TOKEN": "your-token-here"
      }
    }
  }
}
EOF
fi

echo "Binary built successfully!"
echo "Usage: ./bin/mcp-server or node main.js"
echo "MCP Config: mcp-stdio.json (updated with current directory)"
