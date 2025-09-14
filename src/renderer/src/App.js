import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import ChatWindow from './components/ChatWindow';
import ModeSelector from './components/ModeSelector';
import TitleBar from './components/TitleBar';

const { ipcRenderer } = window.require('electron');

const AppContainer = styled(motion.div)`
  width: 100vw;
  height: 100vh;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
`;

function App() {
  const [modes, setModes] = useState({});
  const [currentMode, setCurrentMode] = useState(null);
  const [showModeSelector, setShowModeSelector] = useState(false);

  useEffect(() => {
    // 获取可用模式
    ipcRenderer.invoke('get-modes').then(modesData => {
      setModes(modesData);
      setCurrentMode(modesData.default);
    });
  }, []);

  const handleModeSwitch = async (modeId) => {
    const result = await ipcRenderer.invoke('switch-mode', modeId);
    if (result.success) {
      setCurrentMode(result.mode);
      setShowModeSelector(false);
    }
  };

  return (
    <AppContainer
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <TitleBar 
        currentMode={currentMode}
        onModeClick={() => setShowModeSelector(!showModeSelector)}
      />
      
      <MainContent>
        <AnimatePresence>
          {showModeSelector && (
            <ModeSelector
              modes={modes}
              currentMode={currentMode}
              onModeSelect={handleModeSwitch}
              onClose={() => setShowModeSelector(false)}
            />
          )}
        </AnimatePresence>
        
        <ChatWindow currentMode={currentMode} />
      </MainContent>
    </AppContainer>
  );
}

export default App;