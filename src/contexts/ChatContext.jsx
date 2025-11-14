import { createContext, useContext, useState, useCallback } from 'react';

const ChatContext = createContext();

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState('welcome'); // welcome, chat, processing, complete

  const addMessage = useCallback((message) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      timestamp: new Date(),
      ...message
    }]);
  }, []);

  const addSantaMessage = useCallback((text, delay = 0) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsTyping(true);

        // Simulate typing delay based on text length
        const typingDelay = Math.min(text.length * 30, 2000);

        setTimeout(() => {
          setIsTyping(false);
          addMessage({
            type: 'incoming',
            text,
            sender: 'santa',
            animate: true
          });
          resolve();
        }, typingDelay);
      }, delay);
    });
  }, [addMessage]);

  const addUserMessage = useCallback((text) => {
    addMessage({
      type: 'outgoing',
      text,
      sender: 'user'
    });
  }, [addMessage]);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  const value = {
    messages,
    isTyping,
    currentStep,
    setCurrentStep,
    addMessage,
    addSantaMessage,
    addUserMessage,
    clearMessages,
    setIsTyping
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};
