import { motion } from 'framer-motion';

const TypingIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="chat chat-start mb-4"
    >
      <div className="chat-image avatar">
        <div className="w-10 rounded-full ring-2 ring-santa-red ring-offset-2 ring-offset-base-100">
          <div className="w-full h-full flex items-center justify-center text-2xl bg-gradient-to-br from-red-500 to-red-600">
            🎅
          </div>
        </div>
      </div>

      <div className="chat-bubble bg-base-200 flex items-center gap-1 px-4 py-3 min-w-[60px]">
        <div className="w-2 h-2 bg-base-content/40 rounded-full typing-dot"></div>
        <div className="w-2 h-2 bg-base-content/40 rounded-full typing-dot"></div>
        <div className="w-2 h-2 bg-base-content/40 rounded-full typing-dot"></div>
      </div>
    </motion.div>
  );
};

export default TypingIndicator;
