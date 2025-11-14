import { motion } from 'framer-motion';
import { scaleInVariants } from '../../utils/animations';
import { useTelegramWebApp } from '../../hooks/useTelegramWebApp';
import { useUserData } from '../../contexts/UserDataContext';

const VideoPreview = ({ onDownload, onShare, onCreateNew }) => {
  const { hapticFeedback } = useTelegramWebApp();
  const { userData } = useUserData();

  const handleDownload = () => {
    hapticFeedback('medium');
    onDownload();
  };

  const handleShare = () => {
    hapticFeedback('medium');
    onShare();
  };

  const handleCreateNew = () => {
    hapticFeedback('light');
    onCreateNew();
  };

  const orientationText = userData.videoOrientation === 'vertical' ? 'Вертикальное' : 'Горизонтальное';

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={scaleInVariants}
      className="w-full max-w-md mx-auto px-4"
    >
      {/* Video card with preview */}
      <div className="card bg-base-100 shadow-xl mt-3">
        <figure className="relative">
          {/* Placeholder for video thumbnail */}
          <div className="w-full h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-6xl mb-2">🎅</div>
              <p className="text-sm opacity-80">Поздравление для {userData.childName}</p>
            </div>
          </div>

          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="btn btn-circle btn-lg bg-white/90 border-none hover:bg-white"
              onClick={handleDownload}
            >
              <svg
                className="w-8 h-8 text-primary ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </motion.button>
          </div>
        </figure>

        {/* Card body */}
        <div className="card-body p-4">
          <h3 className="card-title text-base">Поздравление для {userData.childName}</h3>
          <p className="text-sm text-base-content/70">
            Длительность: 1:15 • {orientationText}
          </p>
          <div className="flex gap-2 mt-2">
            <div className="badge badge-primary badge-sm">HD качество</div>
            <div className="badge badge-success badge-sm">Готово</div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-2 mt-4 pb-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDownload}
          className="btn btn-primary btn-block"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Скачать видео
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleShare}
          className="btn btn-outline btn-block"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          Поделиться
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCreateNew}
          className="btn btn-ghost btn-block mt-2"
        >
          Создать ещё одно поздравление
        </motion.button>
      </div>
    </motion.div>
  );
};

export default VideoPreview;
