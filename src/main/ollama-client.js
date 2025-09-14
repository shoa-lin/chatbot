const axios = require('axios');

class OllamaClient {
  constructor(config = {}) {
    this.baseURL = config.base_url || 'http://192.168.31.39:11434';
    this.model = config.model || 'qwen2.5:latest';
    this.timeout = (config.timeout || 60) * 1000;
    this.temperature = config.temperature || 0.1;
    this.max_tokens = config.max_tokens || 4096;
    this.top_p = config.top_p || 0.7;
    this.top_k = config.top_k || 0;
    this.frequency_penalty = config.frequency_penalty || 0;
    this.presence_penalty = config.presence_penalty || 0;
    this.stop = config.stop || [];
  }

  async chat(messages, options = {}) {
    try {
      const response = await axios.post(
        `${this.baseURL}/api/chat`,
        {
          model: this.model,
          messages: messages,
          stream: false,
          options: {
            temperature: options.temperature || this.temperature,
            top_p: options.top_p || this.top_p,
            top_k: options.top_k || this.top_k,
            num_predict: options.max_tokens || this.max_tokens,
            stop: options.stop || this.stop,
            frequency_penalty: options.frequency_penalty || this.frequency_penalty,
            presence_penalty: options.presence_penalty || this.presence_penalty
          }
        },
        {
          timeout: this.timeout,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      return {
        success: true,
        message: response.data.message.content,
        usage: response.data.usage || {}
      };
    } catch (error) {
      console.error('Ollama API Error:', error.message);
      return {
        success: false,
        error: error.message,
        message: '抱歉，AI服务暂时不可用，请稍后再试。'
      };
    }
  }

  async streamChat(messages, onChunk, options = {}) {
    try {
      const response = await axios.post(
        `${this.baseURL}/api/chat`,
        {
          model: this.model,
          messages: messages,
          stream: true,
          options: {
            temperature: options.temperature || this.temperature,
            top_p: options.top_p || this.top_p,
            top_k: options.top_k || this.top_k,
            num_predict: options.max_tokens || this.max_tokens,
            stop: options.stop || this.stop
          }
        },
        {
          timeout: this.timeout,
          responseType: 'stream',
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      let fullMessage = '';
      
      response.data.on('data', (chunk) => {
        const lines = chunk.toString().split('\n').filter(line => line.trim());
        
        for (const line of lines) {
          try {
            const data = JSON.parse(line);
            if (data.message && data.message.content) {
              fullMessage += data.message.content;
              onChunk(data.message.content, fullMessage, data.done || false);
            }
          } catch (e) {
            // 忽略解析错误
          }
        }
      });

      return new Promise((resolve, reject) => {
        response.data.on('end', () => {
          resolve({
            success: true,
            message: fullMessage
          });
        });

        response.data.on('error', (error) => {
          reject({
            success: false,
            error: error.message
          });
        });
      });

    } catch (error) {
      console.error('Ollama Stream Error:', error.message);
      throw {
        success: false,
        error: error.message,
        message: '抱歉，AI服务暂时不可用，请稍后再试。'
      };
    }
  }

  async listModels() {
    try {
      const response = await axios.get(`${this.baseURL}/api/tags`);
      return {
        success: true,
        models: response.data.models || []
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        models: []
      };
    }
  }
}

module.exports = OllamaClient;