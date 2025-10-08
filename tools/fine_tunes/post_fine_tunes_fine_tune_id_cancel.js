/**
 * MCP Server function for Cancel fine-tune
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

function getPost_Fine_Tunes_Fine_Tune_Id_CancelHandler(config) {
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
            const url = `${config.baseUrl}/api/v2/post_fine_tunes_fine_tune_id_cancel${queryString}`;
            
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

function createPost_Fine_Tunes_Fine_Tune_Id_CancelTool(config) {
    return {
        definition: {
            name: "post_fine_tunes_fine_tune_id_cancel",
            description: "Cancel fine-tune",
            parameters: {
        fine_tune_id: { type: "string", required: true, description: "The ID of the fine-tune job." },
            }
        },
        handler: getPost_Fine_Tunes_Fine_Tune_Id_CancelHandler(config)
    };
}

module.exports = {
    APIConfig,
    MCPToolResult,
    getPost_Fine_Tunes_Fine_Tune_Id_CancelHandler,
    createPost_Fine_Tunes_Fine_Tune_Id_CancelTool
};