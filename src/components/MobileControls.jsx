import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

function MobileControls({ onDirectionChange, disabled, theme }) {
  const buttonClass = `p-4 rounded-lg transition-all ${
    disabled
      ? 'opacity-50 cursor-not-allowed'
      : theme === 'light'
      ? 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white'
      : theme === 'retro'
      ? 'bg-retro-dark border-2 border-retro-border text-retro-green hover:bg-retro-green hover:text-retro-dark shadow-[0_0_10px_#00ff00]'
      : 'bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-white'
  }`;

  const handleClick = (direction) => {
    if (!disabled) {
      onDirectionChange(direction);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <button
        onClick={() => handleClick({ x: 0, y: -1 })}
        disabled={disabled}
        className={buttonClass}
      >
        <ArrowUp size={24} />
      </button>
      <div className="flex space-x-2">
        <button
          onClick={() => handleClick({ x: -1, y: 0 })}
          disabled={disabled}
          className={buttonClass}
        >
          <ArrowLeft size={24} />
        </button>
        <button
          onClick={() => handleClick({ x: 0, y: 1 })}
          disabled={disabled}
          className={buttonClass}
        >
          <ArrowDown size={24} />
        </button>
        <button
          onClick={() => handleClick({ x: 1, y: 0 })}
          disabled={disabled}
          className={buttonClass}
        >
          <ArrowRight size={24} />
        </button>
      </div>
    </div>
  );
}

export default MobileControls;
