/**
 * MCP Server function for Retrieve files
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

function getGet_Files_File_IdHandler(config) {
    return async function(ctx, request) {
        try {
            const args = request?.params?.arguments || {};
            if (typeof args !== 'object') {
                return new MCPToolResult("Invalid arguments object", true);
            }
            
            const queryParams = [];
    if (args.file_id !== undefined) {
        queryParams.push(`file_id=${args.file_id}`);
    }
            
            const queryString = queryParams.length > 0 ? '?' + queryParams.join('&') : '';
            const url = `${config.baseUrl}/api/v2/get_files_file_id${queryString}`;
            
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

function createGet_Files_File_IdTool(config) {
    return {
        definition: {
            name: "get_files_file_id",
            description: "Retrieve files",
            parameters: {
        file_id: { type: "string", required: true, description: "The ID of the file to use for this request." },
            }
        },
        handler: getGet_Files_File_IdHandler(config)
    };
}

module.exports = {
    APIConfig,
    MCPToolResult,
    getGet_Files_File_IdHandler,
    createGet_Files_File_IdTool
};