import { useIsMobile } from '@/hooks/use-mobile';

const petals = ['🌸', '🌹', '💮', '🪷', '🏵️'];

const RosePetals = ({ count = 20 }: { count?: number }) => {
  const isMobile = useIsMobile();
  const adjustedCount = isMobile ? Math.min(count, 8) : count;

  const items = Array.from({ length: adjustedCount }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 15,
    duration: Math.random() * 8 + 8,
    size: isMobile ? Math.random() * 10 + 8 : Math.random() * 14 + 10,
    emoji: petals[Math.floor(Math.random() * petals.length)],
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-petal-drift"
          style={{
            left: `${petal.left}%`,
            top: '-5%',
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            fontSize: `${petal.size}px`,
          }}
        >
          {petal.emoji}
        </div>
      ))}
    </div>
  );
};

export default RosePetals;
