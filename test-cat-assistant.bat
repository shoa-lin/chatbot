@echo off
chcp 65001 >nul
echo 🐱 测试小猫AI助手...
echo.

echo 📋 检查项目文件...
if exist "src\renderer\build\floating-ball.html" (
    echo ✅ 小猫悬浮球界面
) else (
    echo ❌ 缺少悬浮球界面
)

if exist "src\renderer\build\chat-with-ai.html" (
    echo ✅ 小猫聊天界面
) else (
    echo ❌ 缺少聊天界面
)

if exist "assets\icon.png" (
    echo ✅ 小猫图标文件
) else (
    echo ❌ 缺少图标文件
)

echo.
echo 🔍 检查Ollama连接...
node test-ollama.js

echo.
echo 🚀 启动小猫助手...
echo 💡 启动后你将看到：
echo    - 桌面上的粉色圆角矩形小猫
echo    - 可爱的小猫耳朵和尾巴动画
echo    - 点击后打开粉色主题的聊天窗口
echo    - 小猫助手的温暖对话风格
echo.

set NODE_ENV=development
npx electron src/main/main.js

echo.
echo 🐱 小猫助手测试完成！
pause