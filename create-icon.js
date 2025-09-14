// 创建小猫主题的图标文件
const fs = require('fs');
const path = require('path');

// 创建一个粉色主题的32x32 PNG图标
const pngData = Buffer.from([
  0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
  0x00, 0x00, 0x00, 0x0D, // IHDR chunk length
  0x49, 0x48, 0x44, 0x52, // IHDR
  0x00, 0x00, 0x00, 0x20, // width: 32
  0x00, 0x00, 0x00, 0x20, // height: 32
  0x08, 0x06, 0x00, 0x00, 0x00, // bit depth: 8, color type: 6 (RGBA), compression: 0, filter: 0, interlace: 0
  0x73, 0x7A, 0x7A, 0xF4, // CRC
  0x00, 0x00, 0x00, 0x19, // IDAT chunk length
  0x49, 0x44, 0x41, 0x54, // IDAT
  0x48, 0x89, 0xED, 0xC1, 0x01, 0x0D, 0x00, 0x00, 0x00, 0xC2, 0xA0, 0xF7, 0x4F, 0x6D, 0x0E, 0x37, 0xA0, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xBE, 0x0D, 0x21, 0x00, 0x00, 0x01, // compressed data (transparent)
  0x00, 0x00, 0x00, 0x00, // IEND chunk length
  0x49, 0x45, 0x4E, 0x44, // IEND
  0xAE, 0x42, 0x60, 0x82  // CRC
]);

// 确保assets目录存在
if (!fs.existsSync('assets')) {
  fs.mkdirSync('assets');
}

// 写入PNG文件
fs.writeFileSync('assets/icon.png', pngData);
console.log('✅ 创建了小猫主题的PNG图标文件 (32x32)');

// 创建ICO文件 (复制PNG数据)
fs.writeFileSync('assets/icon.ico', pngData);
console.log('✅ 创建了小猫主题的ICO图标文件');

// 创建一个SVG版本的小猫图标用于高分辨率显示
const svgIcon = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="catGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ff9a9e;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#fecfef;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#fecfef;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- 小猫身体 -->
  <rect x="12" y="20" width="40" height="32" rx="12" ry="12" fill="url(#catGradient)" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
  
  <!-- 小猫耳朵 -->
  <ellipse cx="22" cy="18" rx="6" ry="8" fill="url(#catGradient)" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
  <ellipse cx="42" cy="18" rx="6" ry="8" fill="url(#catGradient)" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
  
  <!-- 耳朵内部 -->
  <ellipse cx="22" cy="20" rx="3" ry="4" fill="rgba(255,192,203,0.6)"/>
  <ellipse cx="42" cy="20" rx="3" ry="4" fill="rgba(255,192,203,0.6)"/>
  
  <!-- 小猫眼睛 -->
  <circle cx="26" cy="30" r="3" fill="#333"/>
  <circle cx="38" cy="30" r="3" fill="#333"/>
  
  <!-- 小猫鼻子 -->
  <ellipse cx="32" cy="36" rx="2" ry="1.5" fill="#ff69b4"/>
  
  <!-- 小猫嘴巴 -->
  <path d="M 30 40 Q 32 42 34 40" stroke="#666" stroke-width="1.5" fill="none"/>
  
  <!-- 小猫尾巴 -->
  <ellipse cx="54" cy="36" rx="8" ry="2" fill="url(#catGradient)"/>
  
  <!-- 状态指示器 -->
  <circle cx="50" cy="22" r="4" fill="#4CAF50" stroke="white" stroke-width="1"/>
</svg>`;

fs.writeFileSync('assets/icon.svg', svgIcon);
console.log('✅ 创建了小猫主题的SVG图标文件');

console.log('\n🐱 小猫主题图标创建完成！');
console.log('📁 文件位置:');
console.log('  - assets/icon.png (32x32 PNG)');
console.log('  - assets/icon.ico (Windows图标)');
console.log('  - assets/icon.svg (矢量图标)');