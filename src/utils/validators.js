export const validateName = (name) => {
  if (!name || name.trim().length < 2) {
    return { valid: false, error: 'Имя должно содержать минимум 2 символа' };
  }
  if (!/^[а-яА-ЯёЁa-zA-Z\s-]+$/.test(name)) {
    return { valid: false, error: 'Имя может содержать только буквы' };
  }
  return { valid: true };
};

export const validateAge = (ageInput) => {
  // Try to parse number from text
  const ageStr = ageInput.toString().toLowerCase();
  const numberWords = {
    'один': 1, 'одна': 1,
    'два': 2, 'две': 2,
    'три': 3,
    'четыре': 4,
    'пять': 5,
    'шесть': 6,
    'семь': 7,
    'восемь': 8,
    'девять': 9,
    'десять': 10,
    'одиннадцать': 11,
    'двенадцать': 12,
    'тринадцать': 13,
    'четырнадцать': 14,
    'пятнадцать': 15,
    'шестнадцать': 16,
  };

  let age = parseInt(ageInput);

  // Check if input is text representation
  for (const [word, num] of Object.entries(numberWords)) {
    if (ageStr.includes(word)) {
      age = num;
      break;
    }
  }

  if (isNaN(age) || age < 1 || age > 16) {
    return { valid: false, error: 'Возраст должен быть от 1 до 16 лет', age: null };
  }

  return { valid: true, age };
};

export const validateInterests = (text) => {
  if (!text || text.trim().length < 10) {
    return { valid: false, error: 'Пожалуйста, напишите минимум 10 символов' };
  }
  if (text.length > 300) {
    return { valid: false, error: 'Максимум 300 символов' };
  }
  return { valid: true };
};

export const validateWishes = (text) => {
  if (!text || text.trim().length < 15) {
    return { valid: false, error: 'Пожалуйста, напишите минимум 15 символов' };
  }
  if (text.length > 400) {
    return { valid: false, error: 'Максимум 400 символов' };
  }
  return { valid: true };
};
