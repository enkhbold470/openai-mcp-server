/**
 * MCP Server function for Retrieve fine-tune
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

function getGet_Fine_Tunes_Fine_Tune_IdHandler(config) {
    return async function(ctx, request) {
        try {
            const args = request?.params?.arguments || {};
            if (typeof args !== 'object') {
                return new MCPToolResult("Invalid arguments object", true);
            }
            
            const queryParams = [];
    if (args.fine_tune_id !== undefined) {
        queryParams.push(`fine_tune_id=${args.fine_tune_id}`);
    }
            
            const queryString = queryParams.length > 0 ? '?' + queryParams.join('&') : '';
            const url = `${config.baseUrl}/api/v2/get_fine_tunes_fine_tune_id${queryString}`;
            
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

function createGet_Fine_Tunes_Fine_Tune_IdTool(config) {
    return {
        definition: {
            name: "get_fine_tunes_fine_tune_id",
            description: "Retrieve fine-tune",
            parameters: {
        fine_tune_id: { type: "string", required: true, description: "The ID of the fine-tune job." },
            }
        },
        handler: getGet_Fine_Tunes_Fine_Tune_IdHandler(config)
    };
}

module.exports = {
    APIConfig,
    MCPToolResult,
    getGet_Fine_Tunes_Fine_Tune_IdHandler,
    createGet_Fine_Tunes_Fine_Tune_IdTool
};