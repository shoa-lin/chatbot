@echo off
echo 正在构建AI桌面小助手...
echo.

echo 1. 构建React前端...
cd src\renderer
npm run build
cd ..\..

echo.
echo 2. 打包Electron应用...
npm run dist

echo.
echo 构建完成！可执行文件位于 dist/ 目录中。
pause