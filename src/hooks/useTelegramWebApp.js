import { useEffect, useState } from 'react';

export const useTelegramWebApp = () => {
  const [webApp, setWebApp] = useState(null);
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('telegram_light');

  useEffect(() => {
    // Check if Telegram WebApp is available
    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;

      // Initialize WebApp
      tg.ready();
      tg.expand();

      // Set colors based on Telegram theme
      if (tg.themeParams) {
        const isDark = tg.colorScheme === 'dark';
        setTheme(isDark ? 'telegram_dark' : 'telegram_light');
        document.documentElement.setAttribute('data-theme', isDark ? 'telegram_dark' : 'telegram_light');

        // Apply Telegram theme colors
        if (tg.themeParams.bg_color) {
          document.body.style.backgroundColor = tg.themeParams.bg_color;
        }
      }

      // Get user data
      if (tg.initDataUnsafe?.user) {
        setUser(tg.initDataUnsafe.user);
      }

      setWebApp(tg);

      // Setup viewport
      tg.setHeaderColor(tg.themeParams.bg_color || '#ffffff');
      tg.setBackgroundColor(tg.themeParams.bg_color || '#ffffff');

    } else {
      // Fallback for development without Telegram
      console.log('Running outside Telegram WebApp - using defaults');
      document.documentElement.setAttribute('data-theme', 'telegram_light');
      setUser({
        id: 123456,
        first_name: 'Тестовый пользователь',
        username: 'testuser'
      });
    }
  }, []);

  const hapticFeedback = (type = 'medium') => {
    if (webApp?.HapticFeedback) {
      webApp.HapticFeedback.impactOccurred(type);
    }
  };

  const showMainButton = (text, onClick) => {
    if (webApp?.MainButton) {
      webApp.MainButton.setText(text);
      webApp.MainButton.show();
      webApp.MainButton.onClick(onClick);
    }
  };

  const hideMainButton = () => {
    if (webApp?.MainButton) {
      webApp.MainButton.hide();
    }
  };

  const showBackButton = (onClick) => {
    if (webApp?.BackButton) {
      webApp.BackButton.show();
      webApp.BackButton.onClick(onClick);
    }
  };

  const hideBackButton = () => {
    if (webApp?.BackButton) {
      webApp.BackButton.hide();
    }
  };

  const close = () => {
    if (webApp) {
      webApp.close();
    }
  };

  const openLink = (url) => {
    if (webApp) {
      webApp.openLink(url);
    } else {
      window.open(url, '_blank');
    }
  };

  const shareUrl = (url) => {
    if (webApp) {
      webApp.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(url)}`);
    }
  };

  return {
    webApp,
    user,
    theme,
    hapticFeedback,
    showMainButton,
    hideMainButton,
    showBackButton,
    hideBackButton,
    close,
    openLink,
    shareUrl
  };
};
