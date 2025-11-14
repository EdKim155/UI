import { motion } from 'framer-motion';
import { messageVariants } from '../../utils/animations';
import { formatTimestamp } from '../../utils/formatters';
import { useTypingEffect } from '../../hooks/useTypingEffect';

const Message = ({ message, showTypingEffect = false }) => {
  const { type, text, timestamp, sender, animate } = message;
  const isIncoming = type === 'incoming';

  const { displayedText, isTyping } = useTypingEffect(
    showTypingEffect ? text : '',
    60,
    0
  );

  const content = showTypingEffect ? displayedText : text;

  return (
    <motion.div
      variants={animate ? messageVariants : {}}
      initial={animate ? 'hidden' : false}
      animate={animate ? 'visible' : false}
      className={`chat ${isIncoming ? 'chat-start' : 'chat-end'} mb-4`}
    >
      {isIncoming && (
        <div className="chat-image avatar">
          <div className="w-10 rounded-full ring-2 ring-santa-red ring-offset-2 ring-offset-base-100">
            <div className="w-full h-full flex items-center justify-center text-2xl bg-gradient-to-br from-red-500 to-red-600">
              🎅
            </div>
          </div>
        </div>
      )}

      <div className="chat-header text-xs text-base-content/60 mb-1 flex items-center gap-2">
        {isIncoming && (
          <>
            <span>Дедушка Мороз</span>
            <div className="badge badge-success badge-xs">онлайн</div>
          </>
        )}
        {timestamp && (
          <time className="opacity-50">{formatTimestamp(timestamp)}</time>
        )}
      </div>

      <div
        className={`chat-bubble text-message ${
          isIncoming
            ? 'bg-base-100 text-base-content shadow-md border border-base-300'
            : 'bg-primary text-primary-content'
        }`}
        style={{
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word'
        }}
      >
        {content}
        {showTypingEffect && isTyping && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="inline-block w-0.5 h-4 bg-current ml-1"
          >
            |
          </motion.span>
        )}
      </div>

      {isIncoming && (
        <div className="chat-footer opacity-50 text-xs mt-1">
          Прочитано ✓✓
        </div>
      )}
      {!isIncoming && (
        <div className="chat-footer opacity-50 text-xs mt-1">
          Доставлено ✓
        </div>
      )}
    </motion.div>
  );
};

export default Message;
