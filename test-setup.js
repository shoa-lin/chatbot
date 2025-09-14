const fs = require('fs');
const path = require('path');

console.log('🔍 检查项目结构...\n');

const requiredFiles = [
  'package.json',
  'src/main/main.js',
  'src/main/ai-service.js',
  'src/main/ollama-client.js',
  'src/main/mcp-client.js',
  'src/renderer/package.json',
  'src/renderer/src/App.js',
  'src/renderer/src/components/ChatWindow.js',
  'src/renderer/public/index.html',
  'src/renderer/public/floating-ball.html'
];

const requiredDirs = [
  'src',
  'src/main',
  'src/renderer',
  'src/renderer/src',
  'src/renderer/src/components',
  'src/renderer/public',
  'assets'
];

let allGood = true;

console.log('📁 检查目录结构:');
requiredDirs.forEach(dir => {
  if (fs.existsSync(dir)) {
    console.log(`✅ ${dir}`);
  } else {
    console.log(`❌ ${dir} - 缺失`);
    allGood = false;
  }
});

console.log('\n📄 检查必需文件:');
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - 缺失`);
    allGood = false;
  }
});

console.log('\n🔧 检查配置文件:');
try {
  const mainPackage = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  console.log(`✅ 主package.json - 版本: ${mainPackage.version}`);
  
  const rendererPackage = JSON.parse(fs.readFileSync('src/renderer/package.json', 'utf8'));
  console.log(`✅ 前端package.json - React版本: ${rendererPackage.dependencies.react}`);
} catch (error) {
  console.log(`❌ 配置文件解析错误: ${error.message}`);
  allGood = false;
}

console.log('\n📋 下一步操作:');
if (allGood) {
  console.log('🎉 项目结构完整！');
  console.log('');
  console.log('请按以下步骤启动项目:');
  console.log('1. 确保Ollama服务运行在 http://192.168.31.39:11434');
  console.log('2. 运行 start-dev.bat 启动开发环境');
  console.log('3. 或者手动运行:');
  console.log('   npm install');
  console.log('   cd src/renderer && npm install && cd ../..');
  console.log('   npm run dev');
} else {
  console.log('❌ 项目结构不完整，请检查缺失的文件和目录');
}

console.log('\n🤖 AI小助手功能预览:');
console.log('- 悬浮小球界面');
console.log('- 多模式AI对话 (默认助手、Prompt优化、编程助手、测试专家)');
console.log('- 本地Ollama集成');
console.log('- MCP工具支持 (Playwright自动化测试)');
console.log('- 现代化UI设计');
console.log('- 系统托盘和快捷键支持');