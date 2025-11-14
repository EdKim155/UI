import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { scaleInVariants } from '../../utils/animations';

const progressMessages = [
  '🎨 Подбираю новогоднюю атмосферу...',
  '✨ Добавляю волшебные эффекты...',
  '🎵 Накладываю праздничную музыку...',
  '🎬 Монтирую финальное видео...'
];

const GenerationProgress = () => {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 1200); // ~2 minutes total

    // Change messages periodically
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % progressMessages.length);
    }, 30000); // Every 30 seconds

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, []);

  const estimatedTime = Math.max(Math.ceil((100 - progress) * 1.2 / 60), 1);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={scaleInVariants}
      className="w-full bg-base-200 rounded-box p-6 mt-4 mx-4 max-w-md"
    >
      {/* Spinner and message */}
      <div className="flex items-center gap-3 mb-4">
        <span className="loading loading-spinner loading-md text-primary"></span>
        <motion.span
          key={messageIndex}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-sm font-medium"
        >
          {progressMessages[messageIndex]}
        </motion.span>
      </div>

      {/* Progress bar */}
      <div className="relative">
        <progress
          className="progress progress-primary w-full h-3"
          value={progress}
          max="100"
        ></progress>
        <div className="text-center mt-2">
          <span className="text-lg font-bold text-primary">{progress}%</span>
        </div>
      </div>

      {/* Estimated time */}
      <p className="text-xs text-base-content/60 mt-3 text-center">
        Примерное время ожидания: {estimatedTime} {estimatedTime === 1 ? 'минута' : 'минуты'}
      </p>

      {/* Fun facts while waiting */}
      <div className="mt-4 p-3 bg-base-100 rounded-lg">
        <p className="text-xs text-base-content/70 italic text-center">
          💡 Знаете ли вы? Дед Мороз живёт в Великом Устюге уже более 20 лет!
        </p>
      </div>
    </motion.div>
  );
};

export default GenerationProgress;
