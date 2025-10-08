/**
 * MCP Server function for Retrieve engine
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

function getGet_Engines_EngineidHandler(config) {
    return async function(ctx, request) {
        try {
            const args = request?.params?.arguments || {};
            if (typeof args !== 'object') {
                return new MCPToolResult("Invalid arguments object", true);
            }
            
            const queryParams = [];
    if (args.engineId !== undefined) {
        queryParams.push(`engineId=${args.engineId}`);
    }
            
            const queryString = queryParams.length > 0 ? '?' + queryParams.join('&') : '';
            const url = `${config.baseUrl}/api/v2/get_engines_engineid${queryString}`;
            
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

function createGet_Engines_EngineidTool(config) {
    return {
        definition: {
            name: "get_engines_engineid",
            description: "Retrieve engine",
            parameters: {
        engineId: { type: "string", required: true, description: "(Required) (Required) The ID of the engine to use for this request.\n" },
            }
        },
        handler: getGet_Engines_EngineidHandler(config)
    };
}

module.exports = {
    APIConfig,
    MCPToolResult,
    getGet_Engines_EngineidHandler,
    createGet_Engines_EngineidTool
};