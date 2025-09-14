const { spawn } = require('child_process');
const { EventEmitter } = require('events');

class MCPClient extends EventEmitter {
  constructor() {
    super();
    this.servers = new Map();
    this.tools = new Map();
  }

  async startServer(name, config) {
    if (this.servers.has(name)) {
      console.log(`MCP Server ${name} already running`);
      return;
    }

    try {
      const childProcess = spawn(config.command, config.args, {
        env: { ...process.env, ...config.env },
        stdio: ['pipe', 'pipe', 'pipe']
      });

      const server = {
        name,
        process: childProcess,
        config,
        tools: []
      };

      this.servers.set(name, server);

      // 处理服务器输出
      childProcess.stdout.on('data', (data) => {
        this.handleServerMessage(name, data.toString());
      });

      childProcess.stderr.on('data', (data) => {
        console.error(`MCP Server ${name} error:`, data.toString());
      });

      childProcess.on('close', (code) => {
        console.log(`MCP Server ${name} closed with code ${code}`);
        this.servers.delete(name);
      });

      // 初始化服务器
      await this.initializeServer(name);
      
      console.log(`MCP Server ${name} started successfully`);
      return true;
    } catch (error) {
      console.error(`Failed to start MCP Server ${name}:`, error);
      return false;
    }
  }

  async initializeServer(serverName) {
    const server = this.servers.get(serverName);
    if (!server) return;

    // 发送初始化消息
    const initMessage = {
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: '2024-11-05',
        capabilities: {
          tools: {}
        },
        clientInfo: {
          name: 'desktop-ai-assistant',
          version: '1.0.0'
        }
      }
    };

    this.sendMessage(serverName, initMessage);

    // 获取工具列表
    setTimeout(() => {
      this.listTools(serverName);
    }, 1000);
  }

  sendMessage(serverName, message) {
    const server = this.servers.get(serverName);
    if (!server) return;

    const messageStr = JSON.stringify(message) + '\n';
    server.process.stdin.write(messageStr);
  }

  handleServerMessage(serverName, data) {
    try {
      const lines = data.split('\n').filter(line => line.trim());
      
      for (const line of lines) {
        const message = JSON.parse(line);
        
        if (message.method === 'tools/list') {
          this.handleToolsList(serverName, message.result);
        } else if (message.result && message.id) {
          this.emit('response', serverName, message);
        }
      }
    } catch (error) {
      console.error(`Error parsing MCP message from ${serverName}:`, error);
    }
  }

  handleToolsList(serverName, tools) {
    const server = this.servers.get(serverName);
    if (!server) return;

    server.tools = tools.tools || [];
    
    // 注册工具到全局工具映射
    for (const tool of server.tools) {
      this.tools.set(tool.name, {
        serverName,
        tool
      });
    }

    console.log(`Registered ${server.tools.length} tools from ${serverName}`);
  }

  async listTools(serverName) {
    const message = {
      jsonrpc: '2.0',
      id: Date.now(),
      method: 'tools/list'
    };

    this.sendMessage(serverName, message);
  }

  async callTool(toolName, args = {}) {
    const toolInfo = this.tools.get(toolName);
    if (!toolInfo) {
      throw new Error(`Tool ${toolName} not found`);
    }

    const message = {
      jsonrpc: '2.0',
      id: Date.now(),
      method: 'tools/call',
      params: {
        name: toolName,
        arguments: args
      }
    };

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Tool call timeout'));
      }, 30000);

      const responseHandler = (serverName, response) => {
        if (response.id === message.id) {
          clearTimeout(timeout);
          this.removeListener('response', responseHandler);
          
          if (response.error) {
            reject(new Error(response.error.message));
          } else {
            resolve(response.result);
          }
        }
      };

      this.on('response', responseHandler);
      this.sendMessage(toolInfo.serverName, message);
    });
  }

  getAvailableTools() {
    return Array.from(this.tools.keys());
  }

  stopServer(serverName) {
    const server = this.servers.get(serverName);
    if (server) {
      server.process.kill();
      this.servers.delete(serverName);
    }
  }

  stopAllServers() {
    for (const [name] of this.servers) {
      this.stopServer(name);
    }
  }
}

module.exports = MCPClient;