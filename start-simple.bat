@echo off
echo 正在启动AI桌面小助手 (简化版)...
echo.

echo 检查Node.js版本...
node --version
if %errorlevel% neq 0 (
    echo 错误: 未找到Node.js，请先安装Node.js
    pause
    exit /b 1
)

echo.
echo 尝试使用简化配置启动...

REM 如果没有安装依赖，尝试快速安装核心依赖
if not exist "node_modules" (
    echo 安装核心依赖...
    npm config set registry https://registry.npmmirror.com/
    npm install electron@25.0.0 axios@1.5.0 electron-store@8.1.0 --save
    npm config set registry https://registry.npmjs.org/
)

echo.
echo 启动Electron应用...
set NODE_ENV=development
npx electron src/main/main.js

if %errorlevel% neq 0 (
    echo.
    echo 启动失败，请检查:
    echo 1. Node.js是否正确安装
    echo 2. Ollama服务是否运行在 http://192.168.31.39:11434
    echo 3. 网络连接是否正常
    pause
)

pause