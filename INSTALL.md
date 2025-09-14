# 安装指南

由于网络问题，这里提供几种安装方式：

## 方式1: 使用国内镜像 (推荐)

```bash
# 运行镜像安装脚本
install-with-mirror.bat
```

## 方式2: 手动配置镜像

```bash
# 设置npm镜像
npm config set registry https://registry.npmmirror.com/
npm config set electron_mirror https://npmmirror.com/mirrors/electron/

# 安装依赖
npm install

# 恢复镜像
npm config set registry https://registry.npmjs.org/
```

## 方式3: 使用简化版本

如果完整安装有问题，可以使用简化版本：

```bash
# 运行简化启动脚本
start-simple.bat
```

## 方式4: 手动安装核心依赖

```bash
# 只安装核心依赖
npm install electron@25.0.0 axios@1.5.0 electron-store@8.1.0

# 直接启动
npx electron src/main/main.js
```

## 网络问题解决方案

### 1. 使用代理
```bash
npm config set proxy http://your-proxy:port
npm config set https-proxy http://your-proxy:port
```

### 2. 使用淘宝镜像
```bash
npm config set registry https://registry.npmmirror.com/
npm config set electron_mirror https://npmmirror.com/mirrors/electron/
npm config set electron_builder_binaries_mirror https://npmmirror.com/mirrors/electron-builder-binaries/
```

### 3. 离线安装
如果网络问题严重，可以：
1. 在有网络的环境下载依赖包
2. 复制node_modules文件夹到项目目录
3. 直接运行 `npx electron src/main/main.js`

## 验证安装

运行以下命令验证安装：

```bash
node test-setup.js
```

## 启动项目

安装完成后，使用以下任一方式启动：

```bash
# 完整开发环境
npm run dev

# 简化版本
start-simple.bat

# 直接启动
npx electron .
```

## 常见问题

### Q: Electron下载失败
A: 使用国内镜像或手动下载Electron二进制文件

### Q: 依赖安装超时
A: 增加npm超时时间：`npm config set timeout 300000`

### Q: 权限问题
A: 使用管理员权限运行命令提示符

### Q: Ollama连接失败
A: 确保Ollama服务运行在正确的地址和端口