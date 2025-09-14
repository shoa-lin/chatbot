import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader, Trash2 } from 'lucide-react';
import MessageBubble from './MessageBubble';

const { ipcRenderer } = window.require('electron');

const ChatContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  background: transparent;
`;

const MessagesArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
  }
`;

const InputArea = styled.div`
  padding: 16px 20px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  gap: 12px;
  align-items: flex-end;
`;

const InputContainer = styled.div`
  flex: 1;
  position: relative;
`;

const MessageInput = styled.textarea`
  width: 100%;
  min-height: 40px;
  max-height: 120px;
  padding: 12px 16px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.9);
  color: #333;
  font-size: 14px;
  font-family: inherit;
  resize: none;
  outline: none;
  transition: all 0.2s ease;

  &:focus {
    border-color: ${props => props.modeColor || '#4A90E2'};
    box-shadow: 0 0 0 3px ${props => props.modeColor || '#4A90E2'}20;
  }

  &::placeholder {
    color: #999;
  }
`;

const SendButton = styled(motion.button)`
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: ${props => props.modeColor || '#4A90E2'};
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    transform: scale(1.05);
    box-shadow: 0 4px 15px ${props => props.modeColor || '#4A90E2'}40;
  }
`;

const ClearButton = styled(motion.button)`
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 0, 0, 0.1);
    color: #ff4444;
    transform: scale(1.05);
  }
`;

const WelcomeMessage = styled(motion.div)`
  text-align: center;
  padding: 40px 20px;
  color: #666;
`;

const WelcomeIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

const WelcomeText = styled.div`
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
`;

const WelcomeSubtext = styled.div`
  font-size: 14px;
  opacity: 0.7;
`;

function ChatWindow({ currentMode }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    // 加载对话历史
    loadConversationHistory();
  }, [currentMode]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadConversationHistory = async () => {
    try {
      const history = await ipcRenderer.invoke('get-conversation-history');
      setMessages(history || []);
    } catch (error) {
      console.error('Failed to load conversation history:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await ipcRenderer.invoke('send-message', userMessage);
      
      if (response.success) {
        // 重新加载对话历史以获取最新消息
        await loadConversationHistory();
      } else {
        // 显示错误消息
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: response.message || '抱歉，发生了错误。',
          timestamp: Date.now(),
          error: true
        }]);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '抱歉，无法连接到AI服务。',
        timestamp: Date.now(),
        error: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearConversation = async () => {
    try {
      await ipcRenderer.invoke('clear-conversation');
      setMessages([]);
    } catch (error) {
      console.error('Failed to clear conversation:', error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    
    // 自动调整高度
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
  };

  return (
    <ChatContainer>
      <MessagesArea>
        {messages.length === 0 ? (
          <WelcomeMessage
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <WelcomeIcon>{currentMode?.icon || '🤖'}</WelcomeIcon>
            <WelcomeText>你好！我是{currentMode?.name || 'AI助手'}</WelcomeText>
            <WelcomeSubtext>有什么可以帮助你的吗？</WelcomeSubtext>
          </WelcomeMessage>
        ) : (
          <AnimatePresence>
            {messages.map((message, index) => (
              <MessageBubble
                key={`${message.timestamp}-${index}`}
                message={message}
                currentMode={currentMode}
              />
            ))}
          </AnimatePresence>
        )}
        
        {isLoading && (
          <MessageBubble
            message={{
              role: 'assistant',
              content: '正在思考中...',
              timestamp: Date.now(),
              loading: true
            }}
            currentMode={currentMode}
          />
        )}
        
        <div ref={messagesEndRef} />
      </MessagesArea>

      <InputArea>
        <InputContainer>
          <MessageInput
            ref={inputRef}
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder={`向${currentMode?.name || 'AI助手'}发送消息...`}
            modeColor={currentMode?.color}
            disabled={isLoading}
          />
        </InputContainer>
        
        {messages.length > 0 && (
          <ClearButton
            onClick={handleClearConversation}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="清空对话"
          >
            <Trash2 size={16} />
          </ClearButton>
        )}
        
        <SendButton
          onClick={handleSendMessage}
          disabled={!inputValue.trim() || isLoading}
          modeColor={currentMode?.color}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isLoading ? <Loader size={16} className="animate-spin" /> : <Send size={16} />}
        </SendButton>
      </InputArea>
    </ChatContainer>
  );
}

export default ChatWindow;