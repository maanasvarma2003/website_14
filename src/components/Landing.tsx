import { motion } from 'framer-motion';
import { Heart, Sparkles, ArrowDown } from 'lucide-react';
import { useMansionStore } from '@/store/mansionStore';
import mansionGate from '@/assets/mansion-gate.jpg';
import ornateFrame from '@/assets/ornate-frame.png';

const FloatingPetal = ({ delay, left, size, emoji }: { delay: number; left: number; size: number; emoji: string }) => (
  <motion.div
    className="absolute z-[2] pointer-events-none"
    style={{ left: `${left}%`, top: '-5%', fontSize: `${size}px` }}
    animate={{
      y: ['0vh', '110vh'],
      x: [0, Math.random() * 80 - 40],
      rotate: [0, 720],
      opacity: [0, 0.8, 0.6, 0],
    }}
    transition={{ duration: Math.random() * 8 + 10, repeat: Infinity, delay, ease: 'linear' }}
  >
    {emoji}
  </motion.div>
);

const GlowOrb = ({ className, color }: { className: string; color: string }) => (
  <div className={`absolute rounded-full pointer-events-none ${className}`} style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }} />
);

const Landing = () => {
  const setScene = useMansionStore((s) => s.setScene);
  const petals = ['🌹', '🌸', '💮', '🪷', '🏵️', '❀'];

  return (
    <div className="relative bg-[hsl(240,50%,3%)]">
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-x-hidden py-20">
        {/* Background gate image */}
        <div className="absolute inset-0 z-0">
          <img
            src={mansionGate}
            alt="Loveverse Mansion entrance gates"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(240,50%,3%)/0.3] via-transparent to-[hsl(240,50%,3%)/0.85]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(240,50%,3%)] via-transparent to-transparent opacity-70" />
        </div>

        {/* Ambient glows */}
        <GlowOrb className="top-1/4 left-1/2 -translate-x-1/2 w-[500px] md:w-[900px] h-[500px] md:h-[900px] z-[1]" color="hsl(350 80% 50% / 0.08)" />
        <GlowOrb className="bottom-1/3 left-1/4 w-[200px] md:w-[400px] h-[200px] md:h-[400px] z-[1]" color="hsl(40 80% 55% / 0.05)" />
        <GlowOrb className="top-1/3 right-1/4 w-[150px] md:w-[300px] h-[150px] md:h-[300px] z-[1]" color="hsl(350 80% 60% / 0.06)" />

        {/* Falling petals */}
        {Array.from({ length: 12 }).map((_, i) => (
          <FloatingPetal key={i} delay={i * 1.2} left={Math.random() * 100} size={Math.random() * 14 + 10} emoji={petals[i % petals.length]} />
        ))}

        {/* Hero content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl w-full">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.3 }}
          >
            <motion.div
              className="mb-3 sm:mb-5 flex items-center justify-center gap-2 sm:gap-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
            >
              <span className="text-xl sm:text-3xl">🌹</span>
              <span className="text-xs sm:text-sm tracking-[0.3em] sm:tracking-[0.5em] uppercase text-white/40 font-sans">Est. Forever</span>
              <span className="text-xl sm:text-3xl">🌹</span>
            </motion.div>

            <motion.div
              className="mb-3 sm:mb-5 flex items-center justify-center gap-2 sm:gap-3"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Sparkles className="w-5 h-5 sm:w-7 sm:h-7 text-accent" />
              <Heart
                className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-primary fill-primary"
                style={{ filter: 'drop-shadow(0 0 25px hsl(350 80% 60% / 0.5))' }}
              />
              <Sparkles className="w-5 h-5 sm:w-7 sm:h-7 text-accent" />
            </motion.div>

            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-serif text-white mb-1 sm:mb-3 tracking-wide leading-none">
              Welcome to
            </h1>
            <motion.h2
              className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-script text-primary mb-4 sm:mb-6"
              style={{ filter: 'drop-shadow(0 0 40px hsl(350 80% 60% / 0.4))' }}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              The Loveverse
            </motion.h2>

            <div className="rose-divider mb-4 sm:mb-6 max-w-[160px] sm:max-w-xs mx-auto">
              <span className="text-primary text-base sm:text-lg">🌹</span>
            </div>

            <p className="text-sm sm:text-lg md:text-xl text-white/50 font-serif mb-2 sm:mb-4 max-w-2xl mx-auto leading-relaxed px-2">
              Beyond these gates lies a universe built entirely from love —
            </p>
            <p className="text-xs sm:text-base text-white/30 font-serif mb-6 sm:mb-10 max-w-xl mx-auto px-2">
              Every room holds a piece of our heart, every wall whispers our story.
            </p>

            <motion.button
              onClick={() => setScene('mansion')}
              className="group relative px-8 py-3 sm:px-14 sm:py-5 bg-primary text-primary-foreground rounded-full text-sm sm:text-xl font-serif tracking-wider shadow-2xl overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ boxShadow: '0 0 30px hsl(350 80% 60% / 0.4), 0 0 80px hsl(350 80% 60% / 0.15)' }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Open the Gates <span className="text-lg sm:text-2xl">🌹</span>
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-200%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
            </motion.button>
          </motion.div>

          <motion.div
            className="mt-8 sm:mt-14 flex flex-col items-center gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3 }}
          >
            <p className="text-white/20 text-[10px] sm:text-xs font-sans tracking-widest uppercase">
              Visit all rooms to unlock the secret 💝
            </p>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <ArrowDown className="w-4 h-4 text-white/20" />
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-48 bg-gradient-to-t from-[hsl(240,50%,3%)] to-transparent z-[3] pointer-events-none" />
      </section>
    </div>
  );
};

export default Landing;
