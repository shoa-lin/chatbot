@echo off
echo 正在启动AI桌面小助手开发环境...
echo.

echo 1. 检查依赖...
if not exist "node_modules" (
    echo 安装主项目依赖...
    npm install
)

if not exist "src\renderer\node_modules" (
    echo 安装前端依赖...
    cd src\renderer
    npm install
    cd ..\..
)

echo.
echo 2. 启动开发服务器...
set NODE_ENV=development
npm run dev

pause