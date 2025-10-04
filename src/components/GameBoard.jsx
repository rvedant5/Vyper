function GameBoard({ snake, food, gridSize, theme }) {
  const cellSize = Math.min(500 / gridSize, 25);
  const boardSize = cellSize * gridSize;

  // Theme-specific colors
  const getThemeColors = () => {
    switch (theme) {
      case 'light':
        return {
          snakeHead: 'bg-emerald-600',
          snakeBody: 'bg-emerald-500',
          snakeTail: 'bg-emerald-400',
          food: 'bg-rose-500 rounded-full',
          grid: 'bg-gray-100 border border-gray-200',
        };
      case 'retro':
        return {
          snakeHead: 'bg-retro-green shadow-[0_0_10px_#0f0]',
          snakeBody: 'bg-retro-green opacity-85',
          snakeTail: 'bg-retro-green opacity-70',
          food: 'bg-yellow-400 rounded-full shadow-[0_0_15px_#ffff00] animate-pulse',
          grid: 'bg-retro-dark border border-retro-border opacity-20',
        };
      default: // dark
        return {
          snakeHead: 'bg-lime-500',
          snakeBody: 'bg-lime-400',
          snakeTail: 'bg-lime-300',
          food: 'bg-red-500 rounded-full',
          grid: 'bg-gray-800 border border-gray-700',
        };
    }
  };

  const colors = getThemeColors();

  const getCellClasses = (x, y) => {
    const isSnakeHead = snake[0]?.x === x && snake[0]?.y === y;
    const isSnakeTail = snake[snake.length - 1]?.x === x && snake[snake.length - 1]?.y === y;
    const isSnakeBody = snake.some((segment, index) => {
      return segment.x === x && segment.y === y && index !== 0 && index !== snake.length - 1;
    });
    const isFood = food?.x === x && food?.y === y;

    if (isSnakeHead) return colors.snakeHead;
    if (isSnakeTail) return colors.snakeTail;
    if (isSnakeBody) return colors.snakeBody;
    if (isFood) return colors.food;
    return colors.grid;
  };

  const getBorderClass = () => {
    switch (theme) {
      case 'light':
        return 'border-2 border-gray-400';
      case 'retro':
        return 'border-2 border-retro-border shadow-[0_0_20px_#00ff00]';
      default:
        return 'border-2 border-gray-600';
    }
  };

  return (
    <div
      className={`relative ${getBorderClass()}`}
      style={{
        width: `${boardSize}px`,
        height: `${boardSize}px`,
        display: 'grid',
        gridTemplateColumns: `repeat(${gridSize}, ${cellSize}px)`,
        gridTemplateRows: `repeat(${gridSize}, ${cellSize}px)`,
      }}
    >
      {Array.from({ length: gridSize }).map((_, y) =>
        Array.from({ length: gridSize }).map((_, x) => (
          <div
            key={`${x}-${y}`}
            className={`${getCellClasses(x, y)} transition-colors duration-75`}
          />
        ))
      )}
    </div>
  );
}

export default GameBoard;
