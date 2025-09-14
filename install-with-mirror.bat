@echo off
echo 正在使用国内镜像安装依赖...
echo.

echo 1. 设置npm镜像源...
npm config set registry https://registry.npmmirror.com/
npm config set electron_mirror https://npmmirror.com/mirrors/electron/
npm config set electron_builder_binaries_mirror https://npmmirror.com/mirrors/electron-builder-binaries/

echo.
echo 2. 安装主项目依赖...
npm install

if %errorlevel% neq 0 (
    echo 主项目依赖安装失败，尝试清理缓存...
    npm cache clean --force
    npm install
)

echo.
echo 3. 安装前端依赖...
cd src\renderer
npm install

if %errorlevel% neq 0 (
    echo 前端依赖安装失败，尝试清理缓存...
    npm cache clean --force
    npm install
)

cd ..\..

echo.
echo 4. 恢复npm镜像源...
npm config set registry https://registry.npmjs.org/

echo.
echo 安装完成！现在可以运行 npm run dev 启动项目
pause