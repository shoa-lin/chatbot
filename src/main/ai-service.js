const { ipcMain } = require('electron');
const OllamaClient = require('./ollama-client');
const MCPClient = require('./mcp-client');
const Store = require('electron-store');

class AIService {
  constructor() {
    this.store = new Store();
    this.ollama = new OllamaClient({
      base_url: "http://192.168.31.39:11434",
      model: "qwen2.5:latest",
      temperature: 0.1,
      max_tokens: 4096,
      top_p: 0.7
    });
    
    this.mcp = new MCPClient();
    this.modes = this.loadModes();
    this.currentMode = 'default';
    this.conversationHistory = [];
    
    this.setupIPC();
    this.initializeMCP();
  }

  loadModes() {
    return {
      default: {
        name: "通用助手",
        icon: "",
        systemPrompt: "你是一个温和、专业的AI助手。请用简洁、清晰的方式回答用户的问题，保持友好而不失专业的语气。",
        personality: "gentle_professional",
        color: "#C4A484"
      },
      promptOptimizer: {
        name: "提示优化",
        icon: "",
        systemPrompt: "你是提示词优化专家。请分析用户的提示词，提供简洁的改进建议和优化版本。重点关注清晰度、具体性和有效性。",
        personality: "analytical",
        color: "#D4B896"
      },
      coder: {
        name: "编程协助",
        icon: "",
        systemPrompt: "你是编程助手。请提供简洁、实用的代码解决方案，重点关注代码质量和最佳实践。",
        personality: "technical",
        color: "#A8A5A0"
      },
      tester: {
        name: "测试专家",
        icon: "",
        systemPrompt: "你是测试专家。请提供简洁的测试策略和用例设计，重点关注测试的有效性和可执行性。",
        personality: "systematic",
        color: "#8B8B8B"
      }
    };
  }

  async initializeMCP() {
    try {
      // 暂时禁用MCP以确保基本功能工作
      console.log('MCP initialization skipped for now');
      
      // 如果需要启用MCP，取消注释下面的代码
      /*
      await this.mcp.startServer('playwright', {
        command: 'npx',
        args: ['@playwright/mcp@latest'],
        env: {}
      });
      */
      
      console.log('MCP services initialized');
    } catch (error) {
      console.error('Failed to initialize MCP:', error);
    }
  }

  setupIPC() {
    // 获取可用模式
    ipcMain.handle('get-modes', () => {
      return this.modes;
    });

    // 切换模式
    ipcMain.handle('switch-mode', (event, modeId) => {
      if (this.modes[modeId]) {
        this.currentMode = modeId;
        this.conversationHistory = []; // 清空历史记录
        return {
          success: true,
          mode: this.modes[modeId]
        };
      }
      return { success: false, error: 'Mode not found' };
    });

    // 发送消息
    ipcMain.handle('send-message', async (event, message) => {
      return await this.processMessage(message);
    });

    // 获取对话历史
    ipcMain.handle('get-conversation-history', () => {
      return this.conversationHistory;
    });

    // 清空对话历史
    ipcMain.handle('clear-conversation', () => {
      this.conversationHistory = [];
      return { success: true };
    });

    // 获取可用的MCP工具
    ipcMain.handle('get-mcp-tools', () => {
      return this.mcp.getAvailableTools();
    });

    // 调用MCP工具
    ipcMain.handle('call-mcp-tool', async (event, toolName, args) => {
      try {
        const result = await this.mcp.callTool(toolName, args);
        return { success: true, result };
      } catch (error) {
        return { success: false, error: error.message };
      }
    });
  }

  async processMessage(userMessage) {
    try {
      // 添加用户消息到历史记录
      this.conversationHistory.push({
        role: 'user',
        content: userMessage,
        timestamp: Date.now()
      });

      // 构建消息上下文
      const messages = this.buildMessageContext();

      // 检查是否需要使用MCP工具
      const toolCall = this.detectToolCall(userMessage);
      
      let response;
      if (toolCall) {
        response = await this.handleToolCall(toolCall, messages);
      } else {
        // 普通对话
        console.log('发送消息到Ollama:', userMessage);
        const result = await this.ollama.chat(messages);
        
        if (result.success) {
          response = result.message;
        } else {
          console.error('Ollama错误:', result.error);
          response = this.getFallbackResponse(userMessage);
        }
      }

      // 添加AI回复到历史记录
      this.conversationHistory.push({
        role: 'assistant',
        content: response,
        timestamp: Date.now()
      });

      // 保持历史记录在合理长度内
      if (this.conversationHistory.length > 20) {
        this.conversationHistory = this.conversationHistory.slice(-20);
      }

      return {
        success: true,
        message: response,
        mode: this.modes[this.currentMode]
      };

    } catch (error) {
      console.error('Error processing message:', error);
      return {
        success: false,
        error: error.message,
        message: this.getFallbackResponse(userMessage)
      };
    }
  }

  getFallbackResponse(userMessage) {
    const currentModeConfig = this.modes[this.currentMode];
    
    // 简洁的错误提示
    return `暂时无法连接到AI服务。\n\n请检查Ollama服务是否正常运行。`;
  }

  buildMessageContext() {
    const currentModeConfig = this.modes[this.currentMode];
    const messages = [
      {
        role: 'system',
        content: currentModeConfig.systemPrompt
      }
    ];

    // 添加最近的对话历史（最多10条）
    const recentHistory = this.conversationHistory.slice(-10);
    messages.push(...recentHistory.map(msg => ({
      role: msg.role,
      content: msg.content
    })));

    return messages;
  }

  detectToolCall(message) {
    const lowerMessage = message.toLowerCase();
    
    // 检测测试相关的请求
    if (lowerMessage.includes('测试') || lowerMessage.includes('test') || 
        lowerMessage.includes('playwright') || lowerMessage.includes('自动化')) {
      return {
        type: 'playwright',
        intent: 'test',
        message: message
      };
    }

    return null;
  }

  async handleToolCall(toolCall, messages) {
    try {
      switch (toolCall.type) {
        case 'playwright':
          return await this.handlePlaywrightCall(toolCall, messages);
        default:
          return '抱歉，我不知道如何处理这个工具调用。';
      }
    } catch (error) {
      return `工具调用失败: ${error.message}`;
    }
  }

  async handlePlaywrightCall(toolCall, messages) {
    // 首先让AI分析用户需求并生成测试计划
    const planningPrompt = `
用户请求: ${toolCall.message}

请分析用户的测试需求，并提供一个简洁的测试计划。如果需要使用Playwright进行自动化测试，请说明具体的测试步骤。

可用的Playwright MCP工具包括页面操作、元素查找、截图等功能。
`;

    messages.push({
      role: 'user',
      content: planningPrompt
    });

    const planResult = await this.ollama.chat(messages);
    
    // 这里可以根据AI的回复决定是否真的需要调用Playwright工具
    // 为了简化，我们先返回AI的分析结果
    return planResult.message + '\n\n💡 如果您需要我执行具体的自动化测试，请提供更详细的测试目标和网站URL。';
  }

  getCurrentMode() {
    return this.modes[this.currentMode];
  }
}

// 创建全局AI服务实例
const aiService = new AIService();

module.exports = aiService;