import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTelegramWebApp } from '../../hooks/useTelegramWebApp';
import { avatarPopVariants, staggerContainer } from '../../utils/animations';

const avatars = [
  {
    id: 1,
    name: 'Классический',
    emoji: '🎅',
    description: 'Традиционный образ в красной шубе',
    color: 'primary'
  },
  {
    id: 2,
    name: 'Современный',
    emoji: '🧙‍♂️',
    description: 'Стильный вариант с современными элементами',
    color: 'secondary'
  },
  {
    id: 3,
    name: 'Добрый дедушка',
    emoji: '👴',
    description: 'Тёплый, уютный образ',
    color: 'accent'
  },
  {
    id: 4,
    name: 'Весёлый',
    emoji: '🤶',
    description: 'Энергичный, с юмором',
    color: 'success'
  },
  {
    id: 5,
    name: 'Волшебник',
    emoji: '🧙',
    description: 'Мистический, с элементами магии',
    color: 'warning'
  }
];

const AvatarCarousel = ({ onSelect }) => {
  const [selected, setSelected] = useState(null);
  const { hapticFeedback } = useTelegramWebApp();

  const handleSelect = (avatarId) => {
    hapticFeedback('medium');
    setSelected(avatarId);
    setTimeout(() => {
      onSelect(avatarId);
    }, 300);
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="carousel carousel-center w-full gap-4 p-4 bg-base-200 rounded-box max-w-full overflow-x-auto"
    >
      {avatars.map((avatar) => (
        <motion.div
          key={avatar.id}
          variants={avatarPopVariants}
          className="carousel-item flex-col items-center min-w-[120px]"
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="avatar cursor-pointer"
            onClick={() => handleSelect(avatar.id)}
          >
            <div
              className={`w-24 h-24 rounded-full ring ring-${avatar.color} ring-offset-base-100 ring-offset-2 transition-all flex items-center justify-center text-5xl bg-gradient-to-br from-base-200 to-base-300 ${
                selected === avatar.id
                  ? 'ring-4 scale-110'
                  : selected
                  ? 'opacity-50'
                  : 'hover:ring-4'
              }`}
            >
              {avatar.emoji}
            </div>
          </motion.div>

          <p className="mt-2 text-sm font-medium text-center">{avatar.name}</p>

          <button
            className={`btn btn-${avatar.color} btn-sm mt-2 ${
              selected === avatar.id ? 'btn-disabled' : ''
            }`}
            onClick={() => handleSelect(avatar.id)}
            disabled={selected !== null}
          >
            {selected === avatar.id ? 'Выбрано ✓' : 'Выбрать'}
          </button>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default AvatarCarousel;
