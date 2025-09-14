@echo off
chcp 65001 >nul
echo 🔧 测试原生拖拽实现...
echo.

echo 📋 新的拖拽方案:
echo ✅ 原生拖拽: 使用-webkit-app-region: drag
echo ✅ 点击区域: 核心圆点设置为no-drag
echo ✅ 无残影: 使用系统原生拖拽，无残影问题
echo ✅ 跟随鼠标: 完全跟随鼠标移动
echo ✅ 简化代码: 移除复杂的自定义拖拽逻辑

echo.
echo 🚀 启动原生拖拽AI助手...
echo 💡 使用方法:
echo    1. 拖拽: 在悬浮助手的边缘区域按住拖拽
echo    2. 点击: 点击中心的茶色圆点打开聊天窗口
echo    3. 悬停: 鼠标悬停有轻微上浮效果
echo    4. 位置: 拖拽后位置自动保存
echo.

set NODE_ENV=development
npx electron src/main/main.js

echo.
echo 🔧 原生拖拽测试完成！
pause