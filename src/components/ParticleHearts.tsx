import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
  emoji: string;
}

const heartEmojis = ['♥', '💕', '💖', '💗', '💝'];

const ParticleHearts = ({ count = 15, className = "" }: { count?: number; className?: string }) => {
  const isMobile = useIsMobile();
  const adjustedCount = isMobile ? Math.min(count, 8) : count;

  const [hearts] = useState<HeartParticle[]>(() =>
    Array.from({ length: adjustedCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: isMobile ? Math.random() * 12 + 8 : Math.random() * 18 + 10,
      delay: Math.random() * 8,
      duration: Math.random() * 5 + 5,
      opacity: Math.random() * 0.12 + 0.03,
      emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
    }))
  );

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${className}`}>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float text-primary"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            fontSize: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            opacity: heart.opacity,
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  );
};

export default ParticleHearts;
