import { useState, useEffect, useRef, useCallback } from 'react';
import { Trophy, RotateCcw, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(BASE_SPEED);
  
  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback((currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Don't spawn food on snake
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setSpeed(BASE_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || gameOver) return;

    setSnake((prev) => {
      const head = { x: prev[0].x + direction.x, y: prev[0].y + direction.y };

      // Wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        return prev;
      }

      // Self collision
      if (prev.some((segment) => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return prev;
      }

      const newSnake = [head, ...prev];

      // Food collision
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
        setSpeed(p => Math.max(70, p - 2)); // Speed up
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, highScore, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ': // Space to pause
           if (!gameOver) setIsPaused(p => !p);
           else resetGame();
           break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameOver]);

  useEffect(() => {
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tileSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#0f0f0f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 0.5;
    for(let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * tileSize, 0);
        ctx.lineTo(i * tileSize, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * tileSize);
        ctx.lineTo(canvas.width, i * tileSize);
        ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00f3ff' : 'rgba(0, 243, 255, 0.6)';
      
      // Glow effect for snake
      ctx.shadowBlur = isHead ? 15 : 5;
      ctx.shadowColor = '#00f3ff';
      
      const padding = 2;
      ctx.beginPath();
      const x = segment.x * tileSize + padding;
      const y = segment.y * tileSize + padding;
      const r = isHead ? 6 : 4;
      const size = tileSize - padding * 2;
      
      // Draw rounded rect
      ctx.roundRect(x, y, size, size, r);
      ctx.fill();
      
      ctx.shadowBlur = 0;
    });

    // Draw food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    const foodPadding = 4;
    ctx.beginPath();
    ctx.arc(
      food.x * tileSize + tileSize / 2,
      food.y * tileSize + tileSize / 2,
      tileSize / 2 - foodPadding,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="glass-panel rounded-2xl p-8 neon-border-cyan flex flex-col items-center gap-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 mb-1">Score</span>
          <span className="text-3xl font-mono font-bold text-neon-cyan">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 mb-1">High Score</span>
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-neon-yellow" />
            <span className="text-xl font-mono font-bold text-neon-yellow">{highScore.toString().padStart(4, '0')}</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded-lg bg-dark-bg border border-white/5 cursor-none"
        />
        
        <AnimatePresence>
          {(isPaused || gameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg"
            >
              <h2 className={`text-4xl font-display font-black uppercase mb-2 ${gameOver ? 'text-red-500' : 'text-neon-cyan'}`}>
                {gameOver ? 'Game Over' : 'Paused'}
              </h2>
              <p className="text-neutral-400 font-mono text-sm mb-8 tracking-widest">
                {gameOver ? 'Mission Failed' : 'System Standby'}
              </p>
              
              <button
                onClick={gameOver ? resetGame : () => setIsPaused(false)}
                className={`flex items-center gap-3 px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all
                  ${gameOver ? 'bg-red-500 text-black shadow-[0_0_20px_rgba(239,68,68,0.4)]' : 'bg-neon-cyan text-black shadow-[0_0_20px_rgba(0,243,255,0.4)]'}`}
              >
                {gameOver ? (
                  <>
                    <RotateCcw className="w-5 h-5" />
                    Retry
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-current" />
                    Resume
                  </>
                )}
              </button>
              
              <p className="mt-8 text-[10px] uppercase tracking-[0.4em] text-white/20">Press Space to start</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-4 items-center">
        <div className="flex flex-col items-center p-3 rounded-xl border border-white/5 bg-white/5 min-w-[80px]">
            <span className="text-[10px] text-neutral-500 uppercase font-mono mb-1">Speed</span>
            <span className="text-lg font-mono text-neon-lime">{Math.floor(200 - speed)}</span>
        </div>
        <div className="flex flex-col items-center p-3 rounded-xl border border-white/5 bg-white/5 min-w-[80px]">
            <span className="text-[10px] text-neutral-500 uppercase font-mono mb-1">Grid</span>
            <span className="text-lg font-mono text-neon-magenta">{GRID_SIZE}x{GRID_SIZE}</span>
        </div>
      </div>
    </div>
  );
}
