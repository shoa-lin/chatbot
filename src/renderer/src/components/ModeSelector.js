import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Overlay = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(5px);
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 50px;
`;

const ModeGrid = styled(motion.div)`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  max-width: 320px;
  width: 90%;
`;

const ModeCard = styled(motion.button)`
  background: ${props => props.isActive ? props.color : 'rgba(255, 255, 255, 0.8)'};
  color: ${props => props.isActive ? 'white' : '#333'};
  border: 2px solid ${props => props.isActive ? props.color : 'rgba(255, 255, 255, 0.3)'};
  border-radius: 12px;
  padding: 16px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  transition: all 0.2s ease;
  min-height: 80px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    background: ${props => props.color};
    color: white;
  }
`;

const ModeIcon = styled.span`
  font-size: 24px;
`;

const ModeName = styled.span`
  font-size: 12px;
  font-weight: 500;
  line-height: 1.2;
`;

function ModeSelector({ modes, currentMode, onModeSelect, onClose }) {
  return (
    <Overlay
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <ModeGrid
        initial={{ opacity: 0, y: -20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.9 }}
        onClick={e => e.stopPropagation()}
      >
        {Object.entries(modes).map(([modeId, mode]) => (
          <ModeCard
            key={modeId}
            isActive={currentMode?.name === mode.name}
            color={mode.color}
            onClick={() => onModeSelect(modeId)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ModeIcon>{mode.icon}</ModeIcon>
            <ModeName>{mode.name}</ModeName>
          </ModeCard>
        ))}
      </ModeGrid>
    </Overlay>
  );
}

export default ModeSelector;