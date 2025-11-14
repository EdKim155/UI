import { motion } from 'framer-motion';
import { fadeInVariants, slideUpVariants } from '../../utils/animations';

const WelcomeScreen = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 dark:from-base-100 dark:to-base-200 flex flex-col items-center justify-center p-6">
      <motion.div
        initial="hidden"
        animate="visible"
        className="max-w-md w-full text-center"
      >
        {/* Animated Santa Icon */}
        <motion.div
          variants={fadeInVariants}
          className="mb-8 flex justify-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, -5, 5, -5, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1
            }}
            className="text-9xl"
          >
            🎅
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={slideUpVariants}
          className="text-4xl font-bold text-primary mb-4"
        >
          Дедушка Мороз
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={slideUpVariants}
          className="text-lg text-base-content/80 mb-8 leading-relaxed"
        >
          Создай персональное видео-поздравление от Деда Мороза для своего ребёнка!
        </motion.p>

        {/* Features */}
        <motion.div
          variants={slideUpVariants}
          className="bg-white/60 dark:bg-base-300/60 backdrop-blur-sm rounded-2xl p-6 mb-8 space-y-4"
        >
          <div className="flex items-start gap-3 text-left">
            <span className="text-2xl mt-1">✨</span>
            <div>
              <h3 className="font-semibold text-base-content">Персонализированное</h3>
              <p className="text-sm text-base-content/70">Уникальное видео с именем ребёнка</p>
            </div>
          </div>
          <div className="flex items-start gap-3 text-left">
            <span className="text-2xl mt-1">🎥</span>
            <div>
              <h3 className="font-semibold text-base-content">Профессионально</h3>
              <p className="text-sm text-base-content/70">Качественная анимация и озвучка</p>
            </div>
          </div>
          <div className="flex items-start gap-3 text-left">
            <span className="text-2xl mt-1">🎁</span>
            <div>
              <h3 className="font-semibold text-base-content">Волшебно</h3>
              <p className="text-sm text-base-content/70">Создайте незабываемое впечатление</p>
            </div>
          </div>
        </motion.div>

        {/* Start Button */}
        <motion.button
          variants={slideUpVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="btn btn-primary btn-lg btn-block text-lg shadow-xl"
        >
          <span className="mr-2">🎄</span>
          Создать поздравление
        </motion.button>

        {/* Footer */}
        <motion.p
          variants={fadeInVariants}
          className="text-xs text-base-content/50 mt-6"
        >
          Создание займёт всего несколько минут
        </motion.p>
      </motion.div>
    </div>
  );
};

export default WelcomeScreen;
