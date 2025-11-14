import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTelegramWebApp } from '../../hooks/useTelegramWebApp';

const MessageInput = ({ onSend, placeholder = 'Напишите сообщение...', disabled = false, multiline = false }) => {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);
  const { hapticFeedback } = useTelegramWebApp();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current && multiline) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [value, multiline]);

  const handleSend = () => {
    if (!value.trim() || disabled) return;

    hapticFeedback('light');
    onSend(value.trim());
    setValue('');

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !multiline) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-0 left-0 right-0 bg-base-100 border-t border-base-300 p-4 z-40 safe-area-bottom"
    >
      <div className="flex gap-2 items-end max-w-2xl mx-auto">
        {/* Emoji button */}
        <button
          className="btn btn-circle btn-ghost btn-sm flex-shrink-0"
          disabled={disabled}
          onClick={() => hapticFeedback('light')}
        >
          <svg
            className="w-5 h-5 text-base-content/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" strokeWidth={2} />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" strokeWidth={2} strokeLinecap="round" />
            <circle cx="9" cy="9" r="1" fill="currentColor" />
            <circle cx="15" cy="9" r="1" fill="currentColor" />
          </svg>
        </button>

        {/* Text input */}
        <textarea
          ref={textareaRef}
          className="textarea textarea-bordered w-full resize-none min-h-[44px] max-h-[120px] leading-tight"
          placeholder={placeholder}
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />

        {/* Send button */}
        <button
          className={`btn btn-circle flex-shrink-0 ${
            value.trim() ? 'btn-primary' : 'btn-ghost'
          }`}
          onClick={handleSend}
          disabled={!value.trim() || disabled}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </button>
      </div>
    </motion.div>
  );
};

export default MessageInput;
