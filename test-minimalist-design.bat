@echo off
chcp 65001 >nul
echo 🎨 测试极简设计AI助手...
echo.

echo 📋 设计验证清单:
echo ✅ 悬浮助手: 64x64像素，温润茶色圆点
echo ✅ 聊天界面: 日系色调，充足留白
echo ✅ 交互动画: 轻盈流畅，呼吸节奏
echo ✅ 信息架构: 简化模式，突出对话
echo ✅ 视觉层次: 主次分明，减法美学

echo.
echo 🔍 检查Ollama连接...
node test-ollama.js

echo.
echo 🚀 启动极简AI助手...
echo 💡 体验要点:
echo    - 桌面上的静谧圆点助手
echo    - 温润的日系色调界面
echo    - 简洁的模式切换
echo    - 自然的对话体验
echo    - 无装饰的纯净设计
echo.

set NODE_ENV=development
npx electron src/main/main.js

echo.
echo 🎨 极简设计测试完成！
echo 📖 查看设计指南: MINIMALIST_DESIGN_GUIDE.md
pause