function GameControls({
  score,
  highScore,
  isPlaying,
  isPaused,
  gameOver,
  gameMode,
  gridSize,
  onStart,
  onGridSizeChange,
  onGameModeChange,
  theme,
}) {
  const buttonClass = `px-6 py-3 rounded-lg font-semibold transition-all text-lg ${
    theme === 'light'
      ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl'
      : theme === 'retro'
      ? 'bg-retro-dark border-2 border-retro-border text-retro-green hover:bg-retro-green hover:text-retro-dark shadow-[0_0_10px_#00ff00]'
      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
  }`;

  const selectClass = `px-3 py-2 rounded ${
    theme === 'light'
      ? 'bg-white border border-gray-300 text-gray-900'
      : theme === 'retro'
      ? 'bg-retro-dark border border-retro-border text-retro-green'
      : 'bg-gray-800 border border-gray-700 text-white'
  }`;

  const cardClass = `p-6 rounded-lg ${
    theme === 'light'
      ? 'bg-white shadow-lg'
      : theme === 'retro'
      ? 'bg-retro-dark border-2 border-retro-border shadow-[0_0_15px_#00ff00]'
      : 'bg-gray-800'
  }`;

  return (
    <div className="w-full max-w-2xl space-y-4">
      {/* Score Display - Only show when not playing */}
      {!isPlaying && (
        <div className={cardClass}>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className={`text-sm ${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
                Last Score
              </p>
              <p className="text-3xl font-bold">{score}</p>
            </div>
            <div>
              <p className={`text-sm ${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
                High Score
              </p>
              <p className="text-3xl font-bold">{highScore}</p>
            </div>
          </div>
        </div>
      )}

      {/* Game Settings */}
      {!isPlaying && (
        <div className={cardClass}>
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'retro' ? 'text-retro-green' : ''}`}>
                Game Mode
              </label>
              <select
                value={gameMode}
                onChange={(e) => onGameModeChange(e.target.value)}
                className={`w-full ${selectClass}`}
              >
                <option value="normal">Normal (Walls Kill)</option>
                <option value="infinity">Infinity (Wrap Around)</option>
                <option value="reverse">Reverse (Snake Reverses)</option>
              </select>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'retro' ? 'text-retro-green' : ''}`}>
                Grid Size: {gridSize}x{gridSize}
              </label>
              <input
                type="range"
                min="15"
                max="30"
                value={gridSize}
                onChange={(e) => onGridSizeChange(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* Start/Restart Button */}
      <div className="flex justify-center">
        <button onClick={onStart} className={buttonClass}>
          {isPlaying && !gameOver ? '🔄 Restart Game' : '▶️ Start New Game'}
        </button>
      </div>

      {/* Mode Description */}
      {!isPlaying && (
        <div className={`text-center text-sm ${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
          {gameMode === 'normal' && '🎮 Classic mode: Hit walls or yourself to lose'}
          {gameMode === 'infinity' && '♾️ Snake wraps around screen edges'}
          {gameMode === 'reverse' && '🔄 Entire snake reverses direction when you eat food!'}
        </div>
      )}
    </div>
  );
}

export default GameControls;
