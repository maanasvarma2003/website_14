import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Heart, ChevronLeft, ChevronRight, Shuffle, Sparkles } from 'lucide-react';
import { useMansionStore } from '@/store/mansionStore';
import { reasons } from '@/data/reasons';
import { useState, useEffect } from 'react';
import RosePetals from '@/components/RosePetals';

import roomLibrary from '@/assets/room-library.jpg';

const Library = () => {
  const { setScene, markVisited } = useMansionStore();
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    markVisited('library');
  }, [markVisited]);

  const nextPage = () => setCurrentPage((p) => (p + 1) % reasons.length);
  const prevPage = () => setCurrentPage((p) => (p - 1 + reasons.length) % reasons.length);
  const randomPage = () => setCurrentPage(Math.floor(Math.random() * reasons.length));

  return (
    <div className="min-h-[100dvh] bg-gradient-romantic relative overflow-hidden flex flex-col">
      <RosePetals count={8} />

      {/* Hero */}
      <div className="relative h-[28vh] sm:h-[40vh] overflow-hidden flex-shrink-0">
        <img src={roomLibrary} alt="Library" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background" />
        <motion.button
          onClick={() => setScene('mansion')}
          className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center gap-1.5 sm:gap-2 text-white/80 hover:text-white font-serif text-sm sm:text-lg transition-colors backdrop-blur-sm bg-black/20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          Back to Mansion
        </motion.button>
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <motion.div className="text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <BookOpen className="w-10 h-10 sm:w-14 sm:h-14 mx-auto text-white mb-2 sm:mb-4 drop-shadow-lg" />
            <h1 className="text-2xl sm:text-5xl md:text-7xl font-serif text-white mb-1 sm:mb-3 drop-shadow-2xl">
              {reasons.length} Reasons <span className="font-script text-primary">I Love You</span>
            </h1>
            <p className="text-xs sm:text-lg text-white/70 font-serif drop-shadow-lg">
              One for every day we share together
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-6 sm:py-12 flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-lg w-full">
            <motion.div
              key={currentPage}
              className="glass-strong rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-14 text-center min-h-[220px] sm:min-h-[320px] flex flex-col items-center justify-center glow-rose relative overflow-hidden"
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
            >
              {/* Decorative roses */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 text-lg sm:text-2xl opacity-10">🌹</div>
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 text-lg sm:text-2xl opacity-10">🌹</div>
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 text-sm sm:text-lg opacity-10">✨</div>
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-sm sm:text-lg opacity-10">✨</div>

              <span className="text-4xl sm:text-6xl font-serif text-primary mb-2 sm:mb-4 block font-bold">
                #{currentPage + 1}
              </span>
              <div className="rose-divider max-w-[60px] sm:max-w-[80px] mx-auto mb-4 sm:mb-6">
                <Heart className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary fill-primary" />
              </div>
              <p className="text-base sm:text-2xl font-serif text-foreground leading-relaxed italic px-2">
                "{reasons[currentPage]}"
              </p>
              <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-primary fill-primary mt-5 sm:mt-8 animate-heartbeat" />
            </motion.div>

            <div className="flex items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-10">
              <motion.button
                onClick={prevPage}
                className="p-3 sm:p-4 rounded-full bg-card border border-border hover:bg-secondary transition-colors text-foreground shadow-md"
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.button>
              <motion.button
                onClick={randomPage}
                className="p-3 sm:p-4 rounded-full bg-primary text-primary-foreground hover:brightness-110 transition-all shadow-lg"
                title="Random reason"
                whileTap={{ scale: 0.9 }}
                whileHover={{ rotate: 180 }}
              >
                <Shuffle className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
              <motion.button
                onClick={nextPage}
                className="p-3 sm:p-4 rounded-full bg-card border border-border hover:bg-secondary transition-colors text-foreground shadow-md"
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.button>
            </div>
            <p className="text-center text-muted-foreground font-sans text-xs sm:text-sm mt-3 sm:mt-4">
              {currentPage + 1} of {reasons.length} reasons
            </p>
          </div>
        </div>

        {/* Quote */}
        <motion.div
          className="text-center mt-8 sm:mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="rose-divider max-w-[150px] sm:max-w-xs mx-auto mb-3 sm:mb-4">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
          </div>
          <p className="text-base sm:text-xl font-script text-primary px-4">
            "And I'd choose you; in a hundred lifetimes, I'd find you and choose you"
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Library;
