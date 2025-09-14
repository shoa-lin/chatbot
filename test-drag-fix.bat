@echo off
chcp 65001 >nul
echo 🔧 测试拖拽和点击修复...
echo.

echo 📋 修复内容:
echo ✅ 拖拽功能: 添加鼠标拖拽事件处理
echo ✅ 点击检测: 区分拖拽和点击操作
echo ✅ 错误修复: 添加窗口销毁检查
echo ✅ 事件优化: 移除重复的事件监听器
echo ✅ 光标样式: 设置为move光标

echo.
echo 🚀 启动修复后的AI助手...
echo 💡 测试功能:
echo    1. 拖拽: 按住鼠标左键拖动悬浮助手
echo    2. 点击: 快速点击打开聊天窗口
echo    3. 位置: 拖拽后位置会自动保存
echo    4. 稳定: 多次点击不会出现错误
echo.

set NODE_ENV=development
npx electron src/main/main.js

echo.
echo 🔧 拖拽和点击测试完成！
pause