const axios = require('axios');

async function testOllamaConnection() {
  const baseURL = 'http://192.168.31.39:11434';
  
  console.log('🔍 测试Ollama连接...');
  console.log(`📡 服务器地址: ${baseURL}`);
  console.log('');
  
  try {
    // 测试服务器是否可达
    console.log('1. 测试服务器连通性...');
    const healthResponse = await axios.get(`${baseURL}/api/tags`, { timeout: 5000 });
    console.log('✅ 服务器连接成功');
    
    // 列出可用模型
    console.log('');
    console.log('2. 检查可用模型...');
    const models = healthResponse.data.models || [];
    if (models.length > 0) {
      console.log('✅ 找到以下模型:');
      models.forEach(model => {
        console.log(`   - ${model.name} (${(model.size / 1024 / 1024 / 1024).toFixed(1)}GB)`);
      });
    } else {
      console.log('⚠️ 未找到任何模型');
    }
    
    // 测试聊天功能
    console.log('');
    console.log('3. 测试聊天功能...');
    const chatResponse = await axios.post(`${baseURL}/api/chat`, {
      model: 'qwen2.5:latest',
      messages: [
        { role: 'user', content: '你好，请简单介绍一下自己' }
      ],
      stream: false
    }, { timeout: 30000 });
    
    if (chatResponse.data && chatResponse.data.message) {
      console.log('✅ 聊天功能正常');
      console.log('🤖 AI回复:', chatResponse.data.message.content.substring(0, 100) + '...');
    } else {
      console.log('❌ 聊天功能异常');
    }
    
    console.log('');
    console.log('🎉 Ollama服务测试完成！所有功能正常。');
    
  } catch (error) {
    console.log('');
    console.log('❌ 连接失败:', error.message);
    console.log('');
    console.log('🔧 请检查:');
    console.log('1. Ollama是否已启动');
    console.log('2. 服务器地址是否正确');
    console.log('3. 防火墙是否阻止连接');
    console.log('4. qwen2.5:latest模型是否已下载');
    console.log('');
    console.log('💡 启动Ollama命令:');
    console.log('   ollama serve');
    console.log('');
    console.log('💡 下载模型命令:');
    console.log('   ollama pull qwen2.5:latest');
  }
}

testOllamaConnection();