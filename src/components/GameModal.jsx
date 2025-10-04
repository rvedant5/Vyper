import { X } from 'lucide-react';

function GameModal({ isOpen, onClose, children, theme }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
      <div className="relative w-full max-w-4xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className={`absolute -top-12 right-0 p-2 rounded-lg ${
            theme === 'light'
              ? 'bg-white text-gray-900 hover:bg-gray-100'
              : theme === 'retro'
              ? 'bg-retro-dark border-2 border-retro-border text-retro-green hover:bg-retro-green hover:text-retro-dark'
              : 'bg-gray-800 text-white hover:bg-gray-700'
          } transition-all`}
        >
          <X size={24} />
        </button>
        
        {/* Game content */}
        <div className="flex flex-col items-center space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
}

export default GameModal;
