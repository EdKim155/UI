import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatHeader from './ChatHeader';
import Message from './Message';
import TypingIndicator from './TypingIndicator';
import MessageInput from './MessageInput';
import OrientationPicker from '../VideoOrientation/OrientationPicker';
import AvatarCarousel from '../AvatarGallery/AvatarCarousel';
import GenerationProgress from '../Progress/GenerationProgress';
import VideoPreview from '../VideoResult/VideoPreview';
import { useChatContext } from '../../contexts/ChatContext';
import { useUserData } from '../../contexts/UserDataContext';
import { useTelegramWebApp } from '../../hooks/useTelegramWebApp';
import { validateName, validateAge, validateInterests, validateWishes } from '../../utils/validators';

const ChatContainer = () => {
  const messagesEndRef = useRef(null);
  const [currentInput, setCurrentInput] = useState(null);
  const [inputPlaceholder, setInputPlaceholder] = useState('Напишите сообщение...');
  const [showSpecialInput, setShowSpecialInput] = useState(null);

  const { messages, isTyping, currentStep, setCurrentStep, addSantaMessage, addUserMessage } = useChatContext();
  const { userData, updateUserData, telegramUser, isDataComplete } = useUserData();
  const { hapticFeedback } = useTelegramWebApp();

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, showSpecialInput]);

  // Start chat flow
  useEffect(() => {
    const startFlow = async () => {
      const username = telegramUser?.first_name || 'друг';

      // Initial greeting after 2 seconds
      await new Promise(resolve => setTimeout(resolve, 2000));
      await addSantaMessage(
        `Здравствуй, дорог${username.endsWith('а') ? 'ая' : 'ой'} ${username}! 🎄\n\nЯ слышал, ты хочешь, чтобы я поздравил твоего близкого человека с Новым годом!\n\nЯ с удовольствием помогу тебе создать волшебное видео-поздравление ✨`
      );

      await new Promise(resolve => setTimeout(resolve, 1000));
      await addSantaMessage('Для начала, скажи мне, как зовут того, кого мы будем поздравлять?');

      setCurrentStep('askName');
      setCurrentInput('name');
      setInputPlaceholder('Введите имя...');
    };

    if (currentStep === 'welcome' && messages.length === 0) {
      startFlow();
    }
  }, [currentStep, messages.length, telegramUser, addSantaMessage, setCurrentStep]);

  // Handle user input
  const handleUserInput = async (value) => {
    hapticFeedback('light');
    addUserMessage(value);
    setCurrentInput(null);

    switch (currentStep) {
      case 'askName': {
        const validation = validateName(value);
        if (!validation.valid) {
          await addSantaMessage(validation.error);
          setCurrentInput('name');
          return;
        }

        updateUserData('childName', value);
        await addSantaMessage(`${value}! Какое прекрасное имя! ❄️`);
        await new Promise(resolve => setTimeout(resolve, 1000));
        await addSantaMessage(`А сколько лет исполняется ${value}? Или сколько ему/ей сейчас?`);

        setCurrentStep('askAge');
        setCurrentInput('age');
        setInputPlaceholder('Например: 5 или пять лет');
        break;
      }

      case 'askAge': {
        const validation = validateAge(value);
        if (!validation.valid) {
          await addSantaMessage(validation.error);
          setCurrentInput('age');
          return;
        }

        updateUserData('childAge', validation.age);
        const ageWord = validation.age % 10 === 1 && validation.age !== 11 ? 'год' :
                       [2, 3, 4].includes(validation.age % 10) && ![12, 13, 14].includes(validation.age) ? 'года' : 'лет';

        await addSantaMessage(`Ого, уже ${validation.age} ${ageWord}! Как быстро растут дети! 🎁`);
        await new Promise(resolve => setTimeout(resolve, 1000));
        await addSantaMessage(
          `Расскажи мне, чем ${userData.childName} любит заниматься?\n\nМожет быть он/она хорошо учится, занимается спортом, рисует, или есть другие достижения, о которых стоит упомянуть?\n\nЭто поможет мне сделать поздравление по-настоящему особенным! ⭐`
        );

        setCurrentStep('askInterests');
        setCurrentInput('interests');
        setInputPlaceholder('Например: любит рисовать, занимается футболом...');
        break;
      }

      case 'askInterests': {
        const validation = validateInterests(value);
        if (!validation.valid) {
          await addSantaMessage(validation.error);
          setCurrentInput('interests');
          return;
        }

        updateUserData('interests', value);
        await addSantaMessage('Замечательно! Я обязательно упомяну это в поздравлении! 👏');
        await new Promise(resolve => setTimeout(resolve, 1000));
        await addSantaMessage(
          `А теперь самое важное - что бы ты хотел(а) пожелать ${userData.childName} в новом году?\n\nЗдоровья, успехов, новых друзей, исполнения мечты? Я передам все твои пожелания! 🌟`
        );

        setCurrentStep('askWishes');
        setCurrentInput('wishes');
        setInputPlaceholder('Напишите ваши пожелания...');
        break;
      }

      case 'askWishes': {
        const validation = validateWishes(value);
        if (!validation.valid) {
          await addSantaMessage(validation.error);
          setCurrentInput('wishes');
          return;
        }

        updateUserData('wishes', value);
        await addSantaMessage('Какие тёплые пожелания! Я постараюсь вложить в поздравление всю новогоднюю магию! ✨');
        await new Promise(resolve => setTimeout(resolve, 1000));
        await addSantaMessage('Отлично! Теперь выбери, в каком формате ты хочешь получить видео:');

        setCurrentStep('askOrientation');
        setShowSpecialInput('orientation');
        break;
      }
    }
  };

  const handleOrientationSelect = async (orientation) => {
    updateUserData('videoOrientation', orientation);
    setShowSpecialInput(null);

    const response = orientation === 'vertical' ? 'Превосходный выбор! 📱' : 'Превосходный выбор! 📺';
    await addSantaMessage(response);
    await new Promise(resolve => setTimeout(resolve, 1000));
    await addSantaMessage(`Осталось совсем немного! Выбери персонажа, который будет поздравлять ${userData.childName}:`);

    setCurrentStep('askAvatar');
    setShowSpecialInput('avatar');
  };

  const handleAvatarSelect = async (avatarId) => {
    updateUserData('avatarId', avatarId);
    setShowSpecialInput(null);

    await addSantaMessage('Отличный выбор! Этот образ идеально подойдёт для поздравления! 🎭');
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Show confirmation
    const confirmationText = `Прекрасно! Я собрал всю информацию ✨\n\n📝 Данные для поздравления:\n• Имя: ${userData.childName}\n• Возраст: ${userData.childAge}\n• Интересы: ${userData.interests.substring(0, 50)}${userData.interests.length > 50 ? '...' : ''}\n• Формат видео: ${userData.videoOrientation === 'vertical' ? 'вертикальное' : 'горизонтальное'}\n\nВсё верно?`;

    await addSantaMessage(confirmationText);
    setCurrentStep('confirmation');
    setShowSpecialInput('confirmation');
  };

  const handleConfirm = async () => {
    setShowSpecialInput(null);
    await addSantaMessage('Отлично! Я начинаю создавать волшебное поздравление!\n\nЭто может занять несколько минут... ⏳');

    setCurrentStep('generation');
    setShowSpecialInput('generation');

    // Simulate generation (2 minutes)
    setTimeout(async () => {
      setShowSpecialInput(null);
      await addSantaMessage(`🎉 Поздравление готово!\n\nЯ создал особенное видео для ${userData.childName}. Надеюсь, ему/ей понравится! ❄️\n\nСкачай видео и подари немного новогодней магии! 🎁`);
      setCurrentStep('complete');
      setShowSpecialInput('result');
    }, 120000); // 2 minutes
  };

  const handleEdit = async () => {
    setShowSpecialInput(null);
    await addSantaMessage('Хорошо, давай начнём сначала. Как зовут того, кого мы будем поздравлять?');
    setCurrentStep('askName');
    setCurrentInput('name');
    setInputPlaceholder('Введите имя...');
  };

  const handleDownload = () => {
    hapticFeedback('medium');
    // Simulate download
    alert('Видео будет скачано! (В реальной версии здесь будет ссылка на скачивание)');
  };

  const handleShare = () => {
    hapticFeedback('medium');
    // Share via Telegram
    alert('Поделиться через Telegram! (Здесь будет интеграция с Telegram API)');
  };

  const handleCreateNew = async () => {
    setShowSpecialInput(null);
    updateUserData('childName', '');
    updateUserData('childAge', '');
    updateUserData('interests', '');
    updateUserData('wishes', '');
    updateUserData('videoOrientation', '');
    updateUserData('avatarId', null);

    await addSantaMessage('Давай создадим ещё одно поздравление! Как зовут того, кого мы будем поздравлять?');
    setCurrentStep('askName');
    setCurrentInput('name');
    setInputPlaceholder('Введите имя...');
  };

  return (
    <div className="flex flex-col h-screen bg-base-200">
      <ChatHeader />

      {/* Messages container */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24">
        <AnimatePresence>
          {messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}

          {isTyping && <TypingIndicator />}

          {/* Special inputs */}
          {showSpecialInput === 'orientation' && (
            <OrientationPicker onSelect={handleOrientationSelect} />
          )}

          {showSpecialInput === 'avatar' && (
            <AvatarCarousel onSelect={handleAvatarSelect} />
          )}

          {showSpecialInput === 'confirmation' && (
            <div className="flex gap-2 justify-end mt-4 px-4">
              <button className="btn btn-outline btn-sm" onClick={handleEdit}>
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Изменить
              </button>
              <button className="btn btn-primary btn-sm" onClick={handleConfirm}>
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Да, создать видео! 🎬
              </button>
            </div>
          )}

          {showSpecialInput === 'generation' && <GenerationProgress />}

          {showSpecialInput === 'result' && (
            <VideoPreview
              onDownload={handleDownload}
              onShare={handleShare}
              onCreateNew={handleCreateNew}
            />
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Message input */}
      {currentInput && (
        <MessageInput
          onSend={handleUserInput}
          placeholder={inputPlaceholder}
          multiline={currentInput === 'interests' || currentInput === 'wishes'}
        />
      )}
    </div>
  );
};

export default ChatContainer;
