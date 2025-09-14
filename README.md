# AI桌面小助手

一个基于Electron + React的Windows桌面AI助手，支持多模式交互和MCP工具集成。

## 功能特性

- 🤖 **悬浮小球**: 可拖拽的桌面悬浮机器人
- 💬 **智能对话**: 基于本地Ollama的AI对话
- 🎭 **多模式切换**: 支持不同角色和专业领域
- 🛠️ **MCP工具集成**: 支持Playwright自动化测试
- 🎨 **现代UI**: 毛玻璃效果和流畅动画
- ⌨️ **快捷键**: Ctrl+Shift+A 快速召唤

## 支持的模式

- **默认助手** 🤖: 通用AI助手
- **Prompt优化大师** ✨: 专业prompt工程师
- **编程助手** 💻: 代码编写和调试
- **测试专家** 🧪: 自动化测试和质量保证

## 技术栈

- **前端**: Electron + React + Styled Components
- **动画**: Framer Motion
- **AI后端**: Ollama (本地部署)
- **工具集成**: MCP (Model Context Protocol)
- **数据存储**: Electron Store + SQLite

## 快速开始

### 环境要求

- Node.js 16+
- Python 3.8+ (用于MCP工具)
- Ollama (本地AI服务)

### 安装依赖

```bash
# 安装主项目依赖
npm install

# 安装前端依赖
cd src/renderer
npm install
cd ../..
```

### 配置Ollama
参考示例: 
确保Ollama服务运行在 `http://192.168.31.39:11434` 并加载了 `qwen2.5:latest` 模型。

### 配置MCP工具

项目已预配置Playwright MCP工具，确保安装了相关依赖：

```bash
# 安装uv和uvx (Python包管理器)
pip install uv

# MCP工具会自动通过uvx安装
```

### 运行开发环境

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 项目结构

```
desktop-ai-assistant/
├── src/
│   ├── main/                 # Electron主进程
│   │   ├── main.js          # 应用入口
│   │   ├── ai-service.js    # AI服务管理
│   │   ├── ollama-client.js # Ollama客户端
│   │   └── mcp-client.js    # MCP工具客户端
│   └── renderer/            # React前端
│       ├── src/
│       │   ├── components/  # React组件
│       │   └── App.js       # 主应用组件
│       └── public/          # 静态资源
├── assets/                  # 应用资源
└── dist/                   # 构建输出
```

## 使用说明

1. **启动应用**: 运行后会显示悬浮小球
2. **打开主窗口**: 点击悬浮球或使用快捷键 Ctrl+Shift+A
3. **切换模式**: 点击标题栏的模式按钮选择不同角色
4. **开始对话**: 在输入框中输入消息并发送
5. **使用工具**: 在测试专家模式下可以使用自动化测试功能

## 自定义配置

### 修改Ollama配置

编辑 `src/main/ai-service.js` 中的配置：

```javascript
this.ollama = new OllamaClient({
  base_url: "http://your-ollama-server:11434",
  model: "your-model-name",
  temperature: 0.1,
  max_tokens: 4096
});
```

### 添加新模式

在 `src/main/ai-service.js` 的 `loadModes()` 方法中添加新模式：

```javascript
newMode: {
  name: "新模式",
  icon: "🎯",
  systemPrompt: "你的系统提示词...",
  personality: "专业性格",
  color: "#颜色代码"
}
```

## 故障排除

### 常见问题

1. **悬浮球不显示**: 检查Electron是否正确启动
2. **AI不响应**: 确认Ollama服务运行正常
3. **MCP工具失败**: 检查Python环境和uvx安装
4. **窗口无法拖拽**: 确认CSS中的 `-webkit-app-region` 设置

### 日志查看

开发环境下可以打开开发者工具查看详细日志：

```javascript
// 在main.js中取消注释
mainWindow.webContents.openDevTools();
```

## 贡献指南

欢迎提交Issue和Pull Request来改进这个项目！

## 许可证

MIT License