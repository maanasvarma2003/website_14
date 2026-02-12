import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Sparkles, Crown, Star } from 'lucide-react';
import { useMansionStore } from '@/store/mansionStore';
import ParticleHearts from './ParticleHearts';

const SecretRoom = () => {
  const setScene = useMansionStore((s) => s.setScene);

  return (
    <div className="min-h-[100dvh] scene-dark flex items-center justify-center relative overflow-hidden">
      <ParticleHearts count={25} />

      {/* Confetti hearts - fewer on mobile */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-primary"
          initial={{
            x: '50vw',
            y: '50vh',
            scale: 0,
            opacity: 1,
          }}
          animate={{
            x: `${Math.random() * 100}vw`,
            y: `${Math.random() * 100}vh`,
            scale: Math.random() * 1.5 + 0.5,
            opacity: 0,
            rotate: Math.random() * 720,
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 1.5,
            repeat: Infinity,
            repeatDelay: Math.random() * 4,
          }}
          style={{ fontSize: `${Math.random() * 16 + 10}px` }}
        >
          {['♥', '🌹', '✨', '💕', '🌸'][Math.floor(Math.random() * 5)]}
        </motion.div>
      ))}

      {/* Spotlight effects */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[1000px] h-[500px] sm:h-[1000px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(350 80% 50% / 0.15) 0%, transparent 50%)',
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full pointer-events-none animate-glow-pulse"
        style={{
          background: 'radial-gradient(circle, hsl(40 80% 55% / 0.08) 0%, transparent 60%)',
        }}
      />

      <motion.div
        className="relative z-10 text-center px-4 sm:px-6 max-w-3xl w-full"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        {/* Crown and heart decoration */}
        <motion.div
          className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Star className="w-4 h-4 sm:w-6 sm:h-6 text-accent" />
          <Crown className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
          <Star className="w-4 h-4 sm:w-6 sm:h-6 text-accent" />
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Heart className="w-16 h-16 sm:w-24 sm:h-24 mx-auto text-primary fill-primary mb-5 sm:mb-8" style={{ filter: 'drop-shadow(0 0 30px hsl(350 80% 60% / 0.5))' }} />
        </motion.div>

        <h1 className="text-2xl sm:text-4xl md:text-6xl font-serif text-white mb-4 sm:mb-8 leading-tight px-2">
          No matter how many worlds exist,
          <br />
          <motion.span
            className="font-script text-3xl sm:text-5xl md:text-7xl text-primary inline-block mt-2 sm:mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            style={{ filter: 'drop-shadow(0 0 20px hsl(350 80% 60% / 0.4))' }}
          >
            I will always choose you.
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="space-y-4 sm:space-y-6"
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <span className="text-lg sm:text-2xl">🌹</span>
            <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-accent" />
            <span className="text-lg sm:text-2xl">🌹</span>
          </div>
          <p className="text-base sm:text-2xl text-white/60 font-serif italic px-4">
            "You are my today and all of my tomorrows"
          </p>
          <p className="text-sm sm:text-lg text-white/40 font-serif">Forever and always ♥</p>
          
          <div className="pt-2 sm:pt-4 flex items-center justify-center gap-1.5 sm:gap-2">
            {['🌹', '💕', '✨', '💐', '🌸'].map((emoji, i) => (
              <motion.span
                key={i}
                className="text-lg sm:text-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.button
          onClick={() => setScene('mansion')}
          className="mt-8 sm:mt-14 inline-flex items-center gap-1.5 sm:gap-2 text-white/40 hover:text-white/80 font-serif text-sm sm:text-lg transition-colors backdrop-blur-sm bg-white/5 px-4 py-2 sm:px-6 sm:py-3 rounded-full border border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          whileHover={{ scale: 1.05 }}
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          Return to Mansion
        </motion.button>
      </motion.div>
    </div>
  );
};

export default SecretRoom;
