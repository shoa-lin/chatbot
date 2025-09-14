@echo off
chcp 65001 >nul
echo 🔧 测试悬浮窗口修复...
echo.

echo 📋 修复内容:
echo ✅ 窗口尺寸: 调整为64x64像素
echo ✅ 背景透明: html和body都设置为透明
echo ✅ 窗口属性: 添加hasShadow=false和thickFrame=false
echo ✅ 文件加载: 直接加载本地构建文件，不依赖开发服务器

echo.
echo 🚀 启动修复后的AI助手...
echo 💡 现在应该看到:
echo    - 桌面右侧的64x64像素圆点助手
echo    - 完全透明的背景，无矩形边框
echo    - 温润茶色的圆点设计
echo    - 轻微的呼吸动画效果
echo.

set NODE_ENV=development
npx electron src/main/main.js

echo.
echo 🔧 悬浮窗口测试完成！
pause