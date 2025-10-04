import { useState, useEffect, useCallback, useRef } from 'react';
import GameBoard from './GameBoard';
import GameControls from './GameControls';
import GameModal from './GameModal';
import MobileControls from './MobileControls';
import { saveGameStats } from '../utils/storage';
import { useSwipeControls } from '../hooks/useSwipeControls';

const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 1, y: 0 };
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 5;
const MIN_SPEED = 50;

function Game({ theme }) {
  const [gridSize, setGridSize] = useState(() => {
    return parseInt(localStorage.getItem('vyper-gridSize')) || 20;
  });
  const [gameMode, setGameMode] = useState(() => {
    return localStorage.getItem('vyper-gameMode') || 'normal';
  });
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem(`vyper-highScore-${gameMode}`)) || 0;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [showGameModal, setShowGameModal] = useState(false);

  const directionRef = useRef(direction);
  const gameLoopRef = useRef(null);
  const gameBoardRef = useRef(null);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    localStorage.setItem('vyper-gridSize', gridSize.toString());
  }, [gridSize]);

  useEffect(() => {
    localStorage.setItem('vyper-gameMode', gameMode);
    const savedHighScore = parseInt(localStorage.getItem(`vyper-highScore-${gameMode}`)) || 0;
    setHighScore(savedHighScore);
  }, [gameMode]);

  const generateFood = useCallback(() => {
    let newFood;
    do {
      newFood = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize)
      };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, [gridSize, snake]);

  useEffect(() => {
    if (isPlaying && !food) {
      setFood(generateFood());
    }
  }, [isPlaying, food, generateFood]);

  const playSound = (type) => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      if (type === 'eat') {
        oscillator.frequency.value = 800;
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
      } else if (type === 'gameOver') {
        oscillator.frequency.value = 200;
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
      }
    } catch (error) {
      // Silent fail if audio context is not available
      console.log('Audio not available');
    }
  };

  const checkCollision = useCallback((head) => {
    // Wall collision (only in normal mode)
    if (gameMode === 'normal') {
      if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize) {
        return true;
      }
    }

    // Self collision - check if head collides with body (excluding the head itself)
    for (let i = 1; i < snake.length; i++) {
      if (snake[i].x === head.x && snake[i].y === head.y) {
        return true;
      }
    }

    return false;
  }, [gameMode, gridSize, snake]);

  const wrapPosition = useCallback((pos) => {
    return {
      x: (pos.x + gridSize) % gridSize,
      y: (pos.y + gridSize) % gridSize
    };
  }, [gridSize]);

  const moveSnake = useCallback(() => {
    if (isPaused || gameOver) return;

    setSnake(prevSnake => {
      const currentDirection = directionRef.current;
      
      // Calculate new head position
      let newHead = { ...prevSnake[0] };
      newHead.x += currentDirection.x;
      newHead.y += currentDirection.y;

      // Wrap around in infinity and reverse modes
      if (gameMode === 'infinity' || gameMode === 'reverse') {
        newHead = wrapPosition(newHead);
      }

      // Check collision with new head position
      if (checkCollision(newHead)) {
        playSound('gameOver');
        setGameOver(true);
        setIsPlaying(false);
        
        // Save stats
        const newHighScore = Math.max(score, highScore);
        localStorage.setItem(`vyper-highScore-${gameMode}`, newHighScore.toString());
        setHighScore(newHighScore);
        saveGameStats(gameMode, score);
        
        return prevSnake;
      }

      // Create new snake with new head
      const newSnake = [newHead, ...prevSnake];

      // Check if food is eaten
      if (food && newHead.x === food.x && newHead.y === food.y) {
        playSound('eat');
        setScore(prev => prev + 10);
        setFood(null);
        
        // Increase speed
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));

        // In reverse mode, reverse the snake array (swap head and tail visually)
        if (gameMode === 'reverse') {
          return newSnake.reverse();
        }

        return newSnake; // Don't remove tail (snake grows)
      }

      // Remove tail if no food eaten
      newSnake.pop();

      return newSnake;
    });
  }, [isPaused, gameOver, food, score, highScore, gameMode, checkCollision, wrapPosition]);

  useEffect(() => {
    if (isPlaying && !isPaused && !gameOver) {
      gameLoopRef.current = setInterval(moveSnake, speed);
      return () => clearInterval(gameLoopRef.current);
    }
  }, [isPlaying, isPaused, gameOver, moveSnake, speed]);

  const handleDirectionChange = useCallback((newDirection) => {
    const currentDirection = directionRef.current;
    
    // Prevent reversing into itself
    if (
      (newDirection.x === -currentDirection.x && newDirection.y === currentDirection.y) ||
      (newDirection.y === -currentDirection.y && newDirection.x === currentDirection.x)
    ) {
      return;
    }

    setDirection(newDirection);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (isPlaying && !gameOver) {
          setIsPaused(prev => !prev);
        }
        return;
      }

      if (!isPlaying || isPaused || gameOver) return;

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          handleDirectionChange({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          e.preventDefault();
          handleDirectionChange({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handleDirectionChange({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleDirectionChange({ x: 1, y: 0 });
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isPlaying, isPaused, gameOver, handleDirectionChange]);

  // Swipe controls for mobile
  useSwipeControls(gameBoardRef, handleDirectionChange, isPlaying && !isPaused && !gameOver);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
    setFood(generateFood());
    setShowGameModal(true); // Open modal when game starts
  };

  const handleCloseModal = () => {
    setShowGameModal(false);
    setIsPlaying(false);
    setIsPaused(false);
  };

  const handleGridSizeChange = (size) => {
    if (!isPlaying) {
      setGridSize(size);
    }
  };

  const handleGameModeChange = (mode) => {
    if (!isPlaying) {
      setGameMode(mode);
      const savedHighScore = parseInt(localStorage.getItem(`vyper-highScore-${mode}`)) || 0;
      setHighScore(savedHighScore);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">🐍 VYPER</h1>
        <p className={`${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
          Classic Snake Game with Enhanced Features
        </p>
      </div>

      <GameControls
        score={score}
        highScore={highScore}
        isPlaying={isPlaying}
        isPaused={isPaused}
        gameOver={gameOver}
        gameMode={gameMode}
        gridSize={gridSize}
        onStart={startGame}
        onGridSizeChange={handleGridSizeChange}
        onGameModeChange={handleGameModeChange}
        theme={theme}
      />

      {/* Instructions */}
      <div className={`max-w-2xl text-center text-sm ${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
        <p className="mb-2">
          <strong>Desktop:</strong> Use Arrow Keys to move • SPACE to pause
        </p>
        <p>
          <strong>Mobile:</strong> Swipe on board or use control buttons
        </p>
      </div>

      {/* Full-screen Game Modal */}
      <GameModal isOpen={showGameModal} onClose={handleCloseModal} theme={theme}>
        {/* Score Display in Modal */}
        <div className={`w-full p-4 rounded-lg ${
          theme === 'light'
            ? 'bg-white shadow-lg'
            : theme === 'retro'
            ? 'bg-retro-dark border-2 border-retro-border shadow-[0_0_15px_#00ff00]'
            : 'bg-gray-800'
        }`}>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className={`text-sm ${theme === 'retro' ? 'text-retro-green' : 'text-gray-500'}`}>
                Score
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

        {/* Game Board */}
        <div ref={gameBoardRef} className="touch-none">
          <GameBoard
            snake={snake}
            food={food}
            gridSize={gridSize}
            theme={theme}
          />
        </div>

        {/* Status Messages */}
        {isPaused && (
          <div className={`text-xl font-bold ${theme === 'retro' ? 'text-retro-green' : 'text-white'}`}>
            ⏸ PAUSED - Press SPACE to resume
          </div>
        )}

        {gameOver && (
          <div className={`text-xl font-bold ${theme === 'retro' ? 'text-retro-green' : 'text-red-500'}`}>
            💀 GAME OVER! Final Score: {score}
          </div>
        )}

        {/* Mobile Controls in Modal */}
        <div className="md:hidden">
          <MobileControls
            onDirectionChange={handleDirectionChange}
            disabled={!isPlaying || isPaused || gameOver}
            theme={theme}
          />
        </div>
      </GameModal>
    </div>
  );
}

export default Game;
