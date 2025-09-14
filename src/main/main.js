const { app, BrowserWindow, Tray, Menu, ipcMain, globalShortcut, screen } = require('electron');
const path = require('path');
const Store = require('electron-store');

// 初始化AI服务
require('./ai-service');

const store = new Store();
let mainWindow = null;
let floatingBall = null;
let tray = null;

// 应用配置
const APP_CONFIG = {
  floatingBall: {
    width: 64,
    height: 64,
    defaultX: 100,
    defaultY: 100
  },
  mainWindow: {
    width: 400,
    height: 600,
    minWidth: 350,
    minHeight: 500
  }
};

function createFloatingBall() {
  try {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;
    const savedPosition = store.get('floatingBallPosition', {
      x: APP_CONFIG.floatingBall.defaultX,
      y: APP_CONFIG.floatingBall.defaultY
    });

    // 确保位置在屏幕范围内
    const validX = Math.max(0, Math.min(savedPosition.x, width - APP_CONFIG.floatingBall.width));
    const validY = Math.max(0, Math.min(savedPosition.y, height - APP_CONFIG.floatingBall.height));

    floatingBall = new BrowserWindow({
      width: APP_CONFIG.floatingBall.width,
      height: APP_CONFIG.floatingBall.height,
      x: validX,
      y: validY,
      frame: false,
      transparent: true,
      alwaysOnTop: true,
      skipTaskbar: true,
      resizable: false,
      movable: true, // 使用原生拖拽
      hasShadow: false,
      thickFrame: false,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false,
        backgroundThrottling: false
      }
    });

  // 直接加载本地构建的悬浮球文件
  floatingBall.loadFile(path.join(__dirname, '../renderer/build/floating-ball.html'));

  // 保存位置
  floatingBall.on('moved', () => {
    const position = floatingBall.getPosition();
    store.set('floatingBallPosition', { x: position[0], y: position[1] });
  });

    // 窗口加载完成后的初始化
    floatingBall.webContents.on('did-finish-load', () => {
      console.log('✅ 悬浮助手加载完成');
    });

    // 窗口关闭事件
    floatingBall.on('closed', () => {
      floatingBall = null;
    });

  } catch (error) {
    console.error('❌ 创建悬浮助手失败:', error);
  }
}

function createMainWindow() {
  const savedBounds = store.get('mainWindowBounds', {
    width: APP_CONFIG.mainWindow.width,
    height: APP_CONFIG.mainWindow.height
  });

  mainWindow = new BrowserWindow({
    ...savedBounds,
    minWidth: APP_CONFIG.mainWindow.minWidth,
    minHeight: APP_CONFIG.mainWindow.minHeight,
    frame: false,
    transparent: true,
    show: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  const isDev = process.env.NODE_ENV === 'development';
  if (isDev) {
    // 使用本地构建的聊天界面
    mainWindow.loadFile(path.join(__dirname, '../renderer/build/chat-with-ai.html'));
    // mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/build/chat-with-ai.html'));
  }

  // 保存窗口状态
  mainWindow.on('resize', () => {
    store.set('mainWindowBounds', mainWindow.getBounds());
  });

  mainWindow.on('move', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      store.set('mainWindowBounds', mainWindow.getBounds());
    }
  });

  // 窗口关闭事件
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createTray() {
  // 创建系统托盘图标
  try {
    const iconPath = path.join(__dirname, '../../assets/icon.png');
    const fs = require('fs');
    
    if (fs.existsSync(iconPath)) {
      tray = new Tray(iconPath);
      console.log('✅ 系统托盘创建成功');
    } else {
      console.log('⚠️ 托盘图标文件不存在，跳过托盘创建');
      return;
    }
  } catch (error) {
    console.log('❌ 创建托盘失败:', error.message);
    return;
  }
  
  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示小助手',
      click: () => {
        if (floatingBall) {
          floatingBall.show();
        }
      }
    },
    {
      label: '打开主窗口',
      click: () => {
        if (mainWindow) {
          mainWindow.show();
        }
      }
    },
    { type: 'separator' },
    {
      label: '设置',
      click: () => {
        // TODO: 打开设置窗口
      }
    },
    { type: 'separator' },
    {
      label: '退出',
      click: () => {
        app.quit();
      }
    }
  ]);

  tray.setContextMenu(contextMenu);
  tray.setToolTip('AI小助手');
}

// IPC 事件处理
ipcMain.on('toggle-main-window', () => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
  }
});

ipcMain.on('hide-floating-ball', () => {
  if (floatingBall && !floatingBall.isDestroyed()) {
    floatingBall.hide();
  }
});

ipcMain.on('show-floating-ball', () => {
  if (floatingBall && !floatingBall.isDestroyed()) {
    floatingBall.show();
  }
});

ipcMain.on('quit-app', () => {
  app.quit();
});

ipcMain.on('move-floating-ball', (event, deltaX, deltaY) => {
  if (floatingBall && !floatingBall.isDestroyed()) {
    const [currentX, currentY] = floatingBall.getPosition();
    floatingBall.setPosition(currentX + deltaX, currentY + deltaY);
  }
});

// 应用事件
app.whenReady().then(() => {
  createFloatingBall();
  createMainWindow();
  createTray();

  // 注册全局快捷键
  globalShortcut.register('CommandOrControl+Shift+A', () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide();
      } else {
        mainWindow.show();
        mainWindow.focus();
      }
    }
  });
});

app.on('window-all-closed', () => {
  // 在 macOS 上保持应用运行
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createFloatingBall();
    createMainWindow();
  }
});

app.on('will-quit', () => {
  // 注销全局快捷键
  globalShortcut.unregisterAll();
});