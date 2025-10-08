/**
 * MCP Server function for Create embeddings
 */

const axios = require('axios');

class APIConfig {
    constructor(baseUrl, apiKey) {
        this.baseUrl = baseUrl;
        this.apiKey = apiKey;
    }
}

class MCPToolResult {
    constructor(content, isError = false) {
        this.content = content;
        this.isError = isError;
    }
}

function getPost_EmbeddingsHandler(config) {
    return async function(ctx, request) {
        try {
            const args = request?.params?.arguments || {};
            if (typeof args !== 'object') {
                return new MCPToolResult("Invalid arguments object", true);
            }
            
            const queryParams = [];

            
            const queryString = queryParams.length > 0 ? '?' + queryParams.join('&') : '';
            const url = `${config.baseUrl}/api/v2/post_embeddings${queryString}`;
            
            const headers = {
                'Authorization': `Bearer ${config.apiKey}`,
                'Accept': 'application/json'
            };
            
            const response = await axios.get(url, { headers });
            
            if (response.status >= 400) {
                return new MCPToolResult(`API error: ${response.data}`, true);
            }
            
            const prettyJSON = JSON.stringify(response.data, null, 2);
            return new MCPToolResult(prettyJSON);
            
        } catch (error) {
            if (error.response) {
                return new MCPToolResult(`Request failed: ${error.response.data}`, true);
            }
            return new MCPToolResult(`Unexpected error: ${error.message}`, true);
        }
    };
}

function createPost_EmbeddingsTool(config) {
    return {
        definition: {
            name: "post_embeddings",
            description: "Create embeddings",
            parameters: {

            }
        },
        handler: getPost_EmbeddingsHandler(config)
    };
}

module.exports = {
    APIConfig,
    MCPToolResult,
    getPost_EmbeddingsHandler,
    createPost_EmbeddingsTool
};