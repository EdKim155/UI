export const formatTimestamp = (date) => {
  const now = new Date();
  const diff = Math.floor((now - date) / 1000); // seconds

  if (diff < 60) return 'только что';
  if (diff < 3600) return `${Math.floor(diff / 60)} мин назад`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} ч назад`;

  return date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getAgeWord = (age) => {
  const lastDigit = age % 10;
  const lastTwoDigits = age % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return 'лет';
  }

  if (lastDigit === 1) return 'год';
  if (lastDigit >= 2 && lastDigit <= 4) return 'года';
  return 'лет';
};

export const getGenderPronoun = (name) => {
  // Simple heuristic based on name ending
  const lastLetter = name.toLowerCase().slice(-1);

  if (['а', 'я'].includes(lastLetter)) {
    return {
      nominative: 'она',
      dative: 'ей',
      possessive: 'её'
    };
  }

  return {
    nominative: 'он',
    dative: 'ему',
    possessive: 'его'
  };
};

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
};
