import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { X, Minus, Settings } from 'lucide-react';

const { ipcRenderer } = window.require('electron');

const TitleBarContainer = styled.div`
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  -webkit-app-region: drag;
  user-select: none;
`;

const ModeButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  color: #333;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 8px;
  transition: all 0.2s ease;
  -webkit-app-region: no-drag;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const ModeIcon = styled.span`
  font-size: 16px;
`;

const WindowControls = styled.div`
  display: flex;
  gap: 8px;
  -webkit-app-region: no-drag;
`;

const ControlButton = styled(motion.button)`
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    color: #333;
  }

  &.close:hover {
    background: #ff5f57;
    color: white;
  }

  &.minimize:hover {
    background: #ffbd2e;
    color: white;
  }
`;

function TitleBar({ currentMode, onModeClick }) {
  const handleMinimize = () => {
    ipcRenderer.send('hide-floating-ball');
    // 这里应该最小化主窗口，但保持悬浮球显示
    window.close();
  };

  const handleClose = () => {
    window.close();
  };

  return (
    <TitleBarContainer>
      <ModeButton
        onClick={onModeClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {currentMode && (
          <>
            <ModeIcon>{currentMode.icon}</ModeIcon>
            <span>{currentMode.name}</span>
          </>
        )}
      </ModeButton>

      <WindowControls>
        <ControlButton
          className="minimize"
          onClick={handleMinimize}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Minus size={14} />
        </ControlButton>
        
        <ControlButton
          className="close"
          onClick={handleClose}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <X size={14} />
        </ControlButton>
      </WindowControls>
    </TitleBarContainer>
  );
}

export default TitleBar;