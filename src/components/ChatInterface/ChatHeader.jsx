import { motion } from 'framer-motion';
import { slideUpVariants } from '../../utils/animations';

const ChatHeader = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={slideUpVariants}
      className="sticky top-0 z-40 bg-base-100 border-b border-base-300 safe-area-top"
    >
      <div className="flex items-center gap-3 p-4">
        {/* Avatar with online indicator */}
        <div className="avatar online">
          <div className="w-12 rounded-full ring-2 ring-santa-red ring-offset-2 ring-offset-base-100">
            <div className="w-full h-full flex items-center justify-center text-3xl bg-gradient-to-br from-red-500 to-red-600">
              🎅
            </div>
          </div>
        </div>

        {/* Name and status */}
        <div className="flex-1">
          <h3 className="font-semibold text-base-content text-lg">
            Дедушка Мороз
          </h3>
          <p className="text-xs text-success flex items-center gap-1">
            <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
            онлайн
          </p>
        </div>

        {/* Menu button */}
        <button className="btn btn-ghost btn-circle btn-sm">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
            />
          </svg>
        </button>
      </div>
    </motion.div>
  );
};

export default ChatHeader;
