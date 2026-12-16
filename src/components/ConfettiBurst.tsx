import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rot: number;
}

const COLORS = ['#FF1777', '#D4FF1E', '#6600FF', '#FF5A1F', '#B2ECEE', '#FAF6F0'];

export function ConfettiBurst({ triggerCount }: { triggerCount: number }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (triggerCount === 0) return;

    const batch: Particle[] = Array.from({ length: 56 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 56 + (Math.random() - 0.5) * 0.4;
      const speed = 3 + Math.random() * 8;
      return {
        id: Date.now() + i,
        x: window.innerWidth * 0.15 + Math.random() * (window.innerWidth * 0.7),
        y: 80 + Math.random() * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        color: COLORS[i % COLORS.length],
        size: 8 + Math.random() * 8,
        rot: Math.random() * 360,
      };
    });

    setParticles(batch);

    let frameId: number;
    let ticks = 0;
    const animate = () => {
      ticks += 1;
      setParticles((prev) =>
        prev.map((p) => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy + ticks * 0.18,
          rot: p.rot + 8,
        }))
      );
      if (ticks < 85) {
        frameId = requestAnimationFrame(animate);
      } else {
        setParticles([]);
      }
    };
    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [triggerCount]);

  if (particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden"
    >
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size * 0.65,
            backgroundColor: p.color,
            border: '1.5px solid #120D16',
            transform: `rotate(${p.rot}deg)`,
          }}
        />
      ))}
    </div>
  );
}
