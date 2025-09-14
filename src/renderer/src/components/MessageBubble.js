import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { User, Bot, Loader } from 'lucide-react';

const MessageContainer = styled(motion.div)`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  ${props => props.isUser ? 'flex-direction: row-reverse;' : ''}
`;

const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${props => props.isUser ? '#4A90E2' : (props.modeColor || '#667eea')};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 14px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const MessageBubbleContainer = styled.div`
  max-width: 70%;
  display: flex;
  flex-direction: column;
  ${props => props.isUser ? 'align-items: flex-end;' : 'align-items: flex-start;'}
`;

const MessageBubble = styled.div`
  background: ${props => props.isUser 
    ? 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)' 
    : 'rgba(255, 255, 255, 0.9)'
  };
  color: ${props => props.isUser ? 'white' : '#333'};
  padding: 12px 16px;
  border-radius: 18px;
  ${props => props.isUser 
    ? 'border-bottom-right-radius: 6px;' 
    : 'border-bottom-left-radius: 6px;'
  }
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  word-wrap: break-word;
  line-height: 1.5;
  font-size: 14px;
  
  ${props => props.loading && `
    display: flex;
    align-items: center;
    gap: 8px;
  `}
  
  ${props => props.error && `
    background: rgba(255, 0, 0, 0.1);
    border-color: rgba(255, 0, 0, 0.2);
    color: #d32f2f;
  `}
`;

const MessageTime = styled.div`
  font-size: 11px;
  color: #999;
  margin-top: 4px;
  ${props => props.isUser ? 'text-align: right;' : 'text-align: left;'}
`;

const LoadingDots = styled.div`
  display: flex;
  gap: 2px;
  
  .dot {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: currentColor;
    animation: loading 1.4s infinite ease-in-out;
    
    &:nth-child(1) { animation-delay: -0.32s; }
    &:nth-child(2) { animation-delay: -0.16s; }
    &:nth-child(3) { animation-delay: 0s; }
  }
  
  @keyframes loading {
    0%, 80%, 100% { opacity: 0.3; }
    40% { opacity: 1; }
  }
`;

function MessageBubbleComponent({ message, currentMode }) {
  const isUser = message.role === 'user';
  const isLoading = message.loading;
  const isError = message.error;

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatMessage = (content) => {
    // 简单的文本格式化，支持换行
    return content.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        {index < content.split('\n').length - 1 && <br />}
      </React.Fragment>
    ));
  };

  return (
    <MessageContainer
      isUser={isUser}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Avatar isUser={isUser} modeColor={currentMode?.color}>
        {isUser ? (
          <User size={16} />
        ) : (
          <span style={{ fontSize: '16px' }}>
            {currentMode?.icon || '🤖'}
          </span>
        )}
      </Avatar>
      
      <MessageBubbleContainer isUser={isUser}>
        <MessageBubble isUser={isUser} loading={isLoading} error={isError}>
          {isLoading ? (
            <>
              <Loader size={14} className="animate-spin" />
              <LoadingDots>
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
              </LoadingDots>
            </>
          ) : (
            formatMessage(message.content)
          )}
        </MessageBubble>
        
        {!isLoading && (
          <MessageTime isUser={isUser}>
            {formatTime(message.timestamp)}
          </MessageTime>
        )}
      </MessageBubbleContainer>
    </MessageContainer>
  );
}

export default MessageBubbleComponent;