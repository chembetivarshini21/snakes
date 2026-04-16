import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Point {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onScoreChange?: (score: number) => void;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;
const MIN_SPEED = 60;

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [nextDirection, setNextDirection] = useState<Point>({ x: 0, y: -1 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection({ x: 0, y: -1 });
    setNextDirection({ x: 0, y: -1 });
    setScore(0);
    onScoreChange?.(0);
    setIsGameOver(false);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (isGameOver) resetGame();
          else setIsPaused((prev) => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  useEffect(() => {
    if (isPaused || isGameOver) return;

    const moveSnake = () => {
      setDirection(nextDirection);
      const newHead = {
        x: (snake[0].x + nextDirection.x + GRID_SIZE) % GRID_SIZE,
        y: (snake[0].y + nextDirection.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (snake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return;
      }

      const newSnake = [newHead, ...snake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreChange?.(newScore);
        setFood(generateFood(newSnake));
        setSpeed((prev) => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      setSnake(newSnake);
    };

    const gameLoop = setInterval(moveSnake, speed);
    return () => clearInterval(gameLoop);
  }, [snake, nextDirection, food, isPaused, isGameOver, speed, score, highScore, generateFood, onScoreChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw food (neon pink)
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#FF007F';
    ctx.fillStyle = '#FF007F';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw snake (neon green)
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#39FF14';
    ctx.fillStyle = '#39FF14';
    snake.forEach((segment, index) => {
      const x = segment.x * cellSize + 1;
      const y = segment.y * cellSize + 1;
      const size = cellSize - 2;
      
      ctx.fillRect(x, y, size, size);
    });

    // Reset shadow for text
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={440}
        height={440}
        className="rounded-[4px] border-2 border-neon-green shadow-[0_0_40px_rgba(57,255,20,0.1)] bg-black"
      />
      
      {(isPaused || isGameOver) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm rounded-[4px] animate-in fade-in duration-300">
          {isGameOver ? (
            <>
              <h2 className="text-4xl font-black text-white mb-2 tracking-tighter italic uppercase">GAME OVER</h2>
              <p className="text-white/60 mb-8 font-mono text-sm uppercase tracking-widest">Final Score: {score}</p>
              <button
                onClick={resetGame}
                className="flex items-center gap-2 px-8 py-3 bg-neon-green text-black rounded-full font-bold hover:scale-105 transition-transform active:scale-95"
              >
                <RotateCcw size={18} /> TRY AGAIN
              </button>
            </>
          ) : (
            <>
              <h2 className="text-4xl font-black text-white mb-8 tracking-tighter italic uppercase">PAUSED</h2>
              <button
                onClick={() => setIsPaused(false)}
                className="flex items-center gap-2 px-8 py-3 bg-neon-blue text-black rounded-full font-bold hover:scale-105 transition-transform active:scale-95 shadow-[0_0_20px_rgba(0,243,255,0.4)]"
              >
                <Play size={18} /> RESUME
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};
