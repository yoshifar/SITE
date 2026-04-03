'use client';

import { useEffect, useRef, useState } from 'react';

type Defender = {
  x: number;
  y: number;
  speed: number;
  gapX: number;
  gapWidth: number;
  vx: number;
};

type Shot = {
  x: number;
  y: number;
  active: boolean;
};

const WIDTH = 720;
const HEIGHT = 420;
const PLAYER_Y = HEIGHT - 44;
const PLAYER_RADIUS = 14;
const SHOT_SPEED = 9;

export function NutmegGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const defendersRef = useRef<Defender[]>([]);
  const shotRef = useRef<Shot>({ x: WIDTH / 2, y: PLAYER_Y, active: false });
  const spawnTickerRef = useRef(0);
  const scoreRef = useRef(0);
  const bestRef = useRef(0);
  const speedRef = useRef(2.4);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [running, setRunning] = useState(true);
  const [status, setStatus] = useState('עברו עם הכדור בין הרגליים של היריב (Space לבעיטה).');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      keysRef.current[event.key.toLowerCase()] = true;
      if (event.code === 'Space') {
        event.preventDefault();
      }
    };
    const onKeyUp = (event: KeyboardEvent) => {
      keysRef.current[event.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    if (!running) {
      return;
    }

    let playerX = WIDTH / 2;

    const spawnDefender = () => {
      defendersRef.current.push({
        x: 80 + Math.random() * (WIDTH - 160),
        y: -40,
        speed: speedRef.current + Math.random() * 1.35,
        gapX: 0,
        gapWidth: 30 + Math.random() * 24,
        vx: (Math.random() - 0.5) * 1.3,
      });
    };

    const resetGame = () => {
      defendersRef.current = [];
      scoreRef.current = 0;
      speedRef.current = 2.4;
      spawnTickerRef.current = 0;
      shotRef.current = { x: playerX, y: PLAYER_Y, active: false };
      setScore(0);
      setStatus('משחק חדש!');
      spawnDefender();
    };

    resetGame();

    const draw = () => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext('2d');
      if (!canvas || !context) {
        return;
      }

      context.clearRect(0, 0, WIDTH, HEIGHT);
      context.fillStyle = '#0f172a';
      context.fillRect(0, 0, WIDTH, HEIGHT);

      context.strokeStyle = '#1e293b';
      context.lineWidth = 2;
      for (let y = 0; y < HEIGHT; y += 32) {
        context.beginPath();
        context.moveTo(WIDTH / 2, y);
        context.lineTo(WIDTH / 2, y + 14);
        context.stroke();
      }

      context.strokeStyle = '#334155';
      context.strokeRect(20, 20, WIDTH - 40, HEIGHT - 40);

      context.fillStyle = '#38bdf8';
      context.beginPath();
      context.arc(playerX, PLAYER_Y, PLAYER_RADIUS, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = '#f8fafc';
      context.beginPath();
      context.arc(playerX, PLAYER_Y - 24, 10, 0, Math.PI * 2);
      context.fill();

      const shot = shotRef.current;
      if (shot.active) {
        context.fillStyle = '#fde68a';
        context.beginPath();
        context.arc(shot.x, shot.y, 6, 0, Math.PI * 2);
        context.fill();
      }

      defendersRef.current.forEach((defender) => {
        const legY = defender.y + 6;
        const leftLegX = defender.x - defender.gapWidth / 2;
        const rightLegX = defender.x + defender.gapWidth / 2;

        context.fillStyle = '#ef4444';
        context.fillRect(defender.x - 18, defender.y - 16, 36, 14);

        context.fillStyle = '#fca5a5';
        context.fillRect(leftLegX - 8, legY, 10, 28);
        context.fillRect(rightLegX - 2, legY, 10, 28);

        context.strokeStyle = '#fecaca';
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(leftLegX + 2, legY + 18);
        context.lineTo(rightLegX + 2, legY + 18);
        context.stroke();
      });

      context.fillStyle = '#cbd5e1';
      context.font = '16px Arial';
      context.fillText(`ניקוד: ${scoreRef.current}`, 30, 34);
      context.fillText(`שיא: ${bestRef.current}`, 130, 34);
      context.fillText('A/D או חיצים לזוז', WIDTH - 190, 34);
    };

    const loop = () => {
      const moveLeft = keysRef.current['arrowleft'] || keysRef.current['a'];
      const moveRight = keysRef.current['arrowright'] || keysRef.current['d'];

      if (moveLeft) {
        playerX -= 5;
      }
      if (moveRight) {
        playerX += 5;
      }

      playerX = Math.max(40, Math.min(WIDTH - 40, playerX));

      if ((keysRef.current[' '] || keysRef.current['space']) && !shotRef.current.active) {
        shotRef.current = {
          x: playerX,
          y: PLAYER_Y - 18,
          active: true,
        };
      }

      if (shotRef.current.active) {
        shotRef.current.y -= SHOT_SPEED;
        if (shotRef.current.y < -10) {
          shotRef.current.active = false;
        }
      }

      spawnTickerRef.current += 1;
      if (spawnTickerRef.current > 58) {
        spawnTickerRef.current = 0;
        defendersRef.current.push({
          x: 80 + Math.random() * (WIDTH - 160),
          y: -40,
          speed: speedRef.current + Math.random() * 1.35,
          gapX: 0,
          gapWidth: 28 + Math.random() * 26,
          vx: (Math.random() - 0.5) * 1.4,
        });
        speedRef.current += 0.018;
      }

      defendersRef.current = defendersRef.current
        .map((defender) => ({
          ...defender,
          y: defender.y + defender.speed,
          x: Math.max(58, Math.min(WIDTH - 58, defender.x + defender.vx)),
        }))
        .filter((defender) => defender.y < HEIGHT + 60);

      const shot = shotRef.current;

      for (const defender of defendersRef.current) {
        const inShotY = shot.active && shot.y > defender.y && shot.y < defender.y + 36;
        const leftGap = defender.x - defender.gapWidth / 2;
        const rightGap = defender.x + defender.gapWidth / 2;

        if (inShotY && shot.x > leftGap && shot.x < rightGap) {
          shot.active = false;
          scoreRef.current += 1;
          setScore(scoreRef.current);
          if (scoreRef.current > bestRef.current) {
            bestRef.current = scoreRef.current;
            setBest(bestRef.current);
          }
          setStatus('אגוז מושלם! ⚽');
          defender.y = HEIGHT + 80;
        }

        const playerHitsBody =
          defender.y + 16 > PLAYER_Y - 14 &&
          defender.y - 16 < PLAYER_Y + 14 &&
          Math.abs(defender.x - playerX) < 24;

        if (playerHitsBody) {
          setRunning(false);
          setStatus(`נגמר! ניקוד סופי: ${scoreRef.current}. לחץ על "שחק שוב".`);
          draw();
          return;
        }
      }

      draw();
      frameRef.current = requestAnimationFrame(loop);
    };

    frameRef.current = requestAnimationFrame(loop);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [running]);

  const restart = () => {
    setRunning(true);
  };

  return (
    <section className="nutmeg-shell card" aria-live="polite">
      <h2>Nutmeg Lab (בהשראת המשחק Nutmeg!)</h2>
      <p className="muted">
        בניתי כאן גרסת דפדפן מקורית שמחקה את קצב המשחק: התחמקות מתיקולים, תזמון מהיר, וצבירת נקודות דרך
        nutmeg מדויק.
      </p>
      <canvas ref={canvasRef} className="nutmeg-canvas" width={WIDTH} height={HEIGHT} />
      <div className="meta-row">
        <span className="badge">{status}</span>
        <button type="button" className="meta-pill nutmeg-btn" onClick={restart}>
          שחק שוב
        </button>
      </div>
      <p className="footer-note">ניקוד נוכחי: {score} | שיא מקומי: {best}</p>
    </section>
  );
}
