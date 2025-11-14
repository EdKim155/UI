import { useState, useCallback } from 'react';
import { useChatContext } from '../contexts/ChatContext';
import { useUserData } from '../contexts/UserDataContext';

const chatFlow = [
  {
    id: 'greeting',
    getMessage: (username) => `Здравствуй, дорогой ${username || 'друг'}! 🎄\n\nЯ слышал, ты хочешь, чтобы я поздравил твоего близкого человека с Новым годом!\n\nЯ с удовольствием помогу тебе создать волшебное видео-поздравление ✨`,
    expectedInput: null,
    nextStep: 'askName'
  },
  {
    id: 'askName',
    getMessage: () => 'Для начала, скажи мне, как зовут того, кого мы будем поздравлять?',
    expectedInput: 'text',
    field: 'childName',
    validation: (value) => value.length >= 2,
    errorMessage: 'Пожалуйста, введи настоящее имя',
    response: (name) => `${name}! Какое прекрасное имя! ❄️`,
    nextStep: 'askAge'
  },
  {
    id: 'askAge',
    getMessage: (name) => `А сколько лет исполняется ${name}? Или сколько ему/ей сейчас?`,
    expectedInput: 'number',
    field: 'childAge',
    validation: (value) => {
      const age = parseInt(value);
      return age >= 1 && age <= 16;
    },
    errorMessage: 'Пожалуйста, введи возраст от 1 до 16 лет',
    response: (age) => `Ого, уже ${age} ${getAgeWord(age)}! Как быстро растут дети! 🎁`,
    nextStep: 'askInterests'
  },
  {
    id: 'askInterests',
    getMessage: (name) => `Расскажи мне, чем ${name} любит заниматься?\n\nМожет быть он/она хорошо учится, занимается спортом, рисует, или есть другие достижения, о которых стоит упомянуть?\n\nЭто поможет мне сделать поздравление по-настоящему особенным! ⭐`,
    expectedInput: 'textarea',
    field: 'interests',
    validation: (value) => value.length >= 10 && value.length <= 300,
    errorMessage: 'Пожалуйста, напиши минимум 10 символов',
    response: () => 'Замечательно! Я обязательно упомяну это в поздравлении! 👏',
    nextStep: 'askWishes'
  },
  {
    id: 'askWishes',
    getMessage: (name) => `А теперь самое важное - что бы ты хотел(а) пожелать ${name} в новом году?\n\nЗдоровья, успехов, новых друзей, исполнения мечты? Я передам все твои пожелания! 🌟`,
    expectedInput: 'textarea',
    field: 'wishes',
    validation: (value) => value.length >= 15 && value.length <= 400,
    errorMessage: 'Пожалуйста, напиши минимум 15 символов',
    response: () => 'Какие тёплые пожелания! Я постараюсь вложить в поздравление всю новогоднюю магию! ✨',
    nextStep: 'askOrientation'
  },
  {
    id: 'askOrientation',
    getMessage: () => 'Отлично! Теперь выбери, в каком формате ты хочешь получить видео:',
    expectedInput: 'orientation',
    field: 'videoOrientation',
    response: (orientation) => orientation === 'vertical' ? 'Превосходный выбор! 📱' : 'Превосходный выбор! 📺',
    nextStep: 'askAvatar'
  },
  {
    id: 'askAvatar',
    getMessage: (name) => `Осталось совсем немного! Выбери персонажа, который будет поздравлять ${name}:`,
    expectedInput: 'avatar',
    field: 'avatarId',
    response: () => 'Отличный выбор! Этот образ идеально подойдёт для поздравления! 🎭',
    nextStep: 'confirmation'
  },
  {
    id: 'confirmation',
    getMessage: () => null, // Special handling for confirmation
    expectedInput: 'confirmation',
    nextStep: 'generation'
  }
];

const getAgeWord = (age) => {
  if (age % 10 === 1 && age !== 11) return 'год';
  if ([2, 3, 4].includes(age % 10) && ![12, 13, 14].includes(age)) return 'года';
  return 'лет';
};

export const useChat = () => {
  const { addSantaMessage, addUserMessage } = useChatContext();
  const { userData, updateUserData, telegramUser } = useUserData();
  const [currentFlowStep, setCurrentFlowStep] = useState(0);

  const startChat = useCallback(async () => {
    const username = telegramUser?.first_name || 'друг';
    const step = chatFlow[0];

    await addSantaMessage(step.getMessage(username), 2000);

    if (step.nextStep) {
      const nextStepIndex = chatFlow.findIndex(s => s.id === step.nextStep);
      if (nextStepIndex !== -1) {
        setCurrentFlowStep(nextStepIndex);
        const nextStep = chatFlow[nextStepIndex];
        await addSantaMessage(
          nextStep.getMessage(userData.childName),
          1000
        );
      }
    }
  }, [addSantaMessage, telegramUser, userData.childName]);

  const handleUserInput = useCallback(async (value, field) => {
    const step = chatFlow[currentFlowStep];

    if (!step || step.field !== field) return;

    // Add user message
    addUserMessage(value);

    // Validate
    if (step.validation && !step.validation(value)) {
      await addSantaMessage(step.errorMessage, 500);
      return;
    }

    // Update user data
    updateUserData(field, value);

    // Add santa response
    if (step.response) {
      await addSantaMessage(step.response(value), 500);
    }

    // Move to next step
    if (step.nextStep) {
      const nextStepIndex = chatFlow.findIndex(s => s.id === step.nextStep);
      if (nextStepIndex !== -1) {
        setCurrentFlowStep(nextStepIndex);
        const nextStep = chatFlow[nextStepIndex];

        // Don't send message for confirmation step
        if (nextStep.id !== 'confirmation') {
          await addSantaMessage(
            nextStep.getMessage(userData.childName || value),
            1000
          );
        }
      }
    }
  }, [currentFlowStep, addUserMessage, addSantaMessage, updateUserData, userData.childName]);

  const getCurrentStep = useCallback(() => {
    return chatFlow[currentFlowStep];
  }, [currentFlowStep]);

  return {
    startChat,
    handleUserInput,
    getCurrentStep,
    chatFlow
  };
};
