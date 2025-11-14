import { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen/WelcomeScreen';
import ChatContainer from './components/ChatInterface/ChatContainer';
import { ChatProvider } from './contexts/ChatContext';
import { UserDataProvider } from './contexts/UserDataContext';
import { useTelegramWebApp } from './hooks/useTelegramWebApp';

function AppContent() {
  const [screen, setScreen] = useState('welcome'); // welcome | chat
  const { user, theme } = useTelegramWebApp();

  useEffect(() => {
    // Apply theme
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleStart = () => {
    setScreen('chat');
  };

  return (
    <div className="min-h-screen bg-base-200">
      {screen === 'welcome' ? (
        <WelcomeScreen onStart={handleStart} />
      ) : (
        <ChatContainer />
      )}
    </div>
  );
}

function App() {
  return (
    <UserDataProvider>
      <ChatProvider>
        <AppContent />
      </ChatProvider>
    </UserDataProvider>
  );
}

export default App;
