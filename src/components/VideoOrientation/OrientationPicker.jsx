import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTelegramWebApp } from '../../hooks/useTelegramWebApp';
import { scaleInVariants } from '../../utils/animations';

const OrientationPicker = ({ onSelect }) => {
  const [selected, setSelected] = useState(null);
  const { hapticFeedback } = useTelegramWebApp();

  const handleSelect = (orientation) => {
    hapticFeedback('medium');
    setSelected(orientation);
    setTimeout(() => {
      onSelect(orientation);
    }, 300);
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={scaleInVariants}
      className="flex w-full gap-4 px-4 py-4"
    >
      {/* Vertical */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => handleSelect('vertical')}
        disabled={selected !== null}
        className={`card bg-gradient-to-br from-blue-500 to-blue-600 rounded-box h-32 grow flex flex-col items-center justify-center text-white shadow-lg transition-all ${
          selected === 'vertical'
            ? 'ring-4 ring-blue-300 ring-offset-2 ring-offset-base-100'
            : selected
            ? 'opacity-50'
            : 'hover:ring-2 hover:ring-blue-300'
        }`}
      >
        <svg
          className="w-12 h-12 mb-2"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="5" y="2" width="14" height="20" rx="2" />
        </svg>
        <span className="font-semibold text-lg">Вертикальное</span>
        <span className="text-xs opacity-80 mt-1">9:16 (Stories, Reels)</span>
      </motion.button>

      {/* Divider */}
      <div className="divider divider-horizontal text-base-content/30 font-medium px-0">
        ИЛИ
      </div>

      {/* Horizontal */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => handleSelect('horizontal')}
        disabled={selected !== null}
        className={`card bg-gradient-to-br from-purple-500 to-purple-600 rounded-box h-32 grow flex flex-col items-center justify-center text-white shadow-lg transition-all ${
          selected === 'horizontal'
            ? 'ring-4 ring-purple-300 ring-offset-2 ring-offset-base-100'
            : selected
            ? 'opacity-50'
            : 'hover:ring-2 hover:ring-purple-300'
        }`}
      >
        <svg
          className="w-12 h-12 mb-2"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="2" y="5" width="20" height="14" rx="2" />
        </svg>
        <span className="font-semibold text-lg">Горизонтальное</span>
        <span className="text-xs opacity-80 mt-1">16:9 (YouTube, TV)</span>
      </motion.button>
    </motion.div>
  );
};

export default OrientationPicker;
