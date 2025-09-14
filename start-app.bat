@echo off
chcp 65001 >nul
echo 🚀 正在启动AI桌面小助手...
echo.

echo 📋 检查环境...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未找到Node.js，请先安装Node.js
    pause
    exit /b 1
)

echo ✅ Node.js环境正常

echo.
echo 📦 检查依赖...
if not exist "node_modules\electron" (
    echo ⚠️ 缺少Electron依赖，正在安装...
    npm install electron@25.0.0 --save-dev
)

if not exist "node_modules\axios" (
    echo ⚠️ 缺少核心依赖，正在安装...
    npm install axios electron-store --save
)

echo ✅ 依赖检查完成

echo.
echo 🤖 启动AI小助手...
set NODE_ENV=development
npx electron src/main/main.js

if %errorlevel% neq 0 (
    echo.
    echo ❌ 启动失败，请检查:
    echo 1. Ollama服务是否运行在 http://192.168.31.39:11434
    echo 2. 防火墙是否阻止了应用
    echo 3. 端口是否被占用
    pause
) else (
    echo.
    echo ✅ 应用已关闭
)

pause