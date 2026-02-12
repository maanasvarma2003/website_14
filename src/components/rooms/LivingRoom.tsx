import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Heart, Sparkles } from 'lucide-react';
import { useMansionStore } from '@/store/mansionStore';
import { stories } from '@/data/stories';
import { useEffect } from 'react';
import RosePetals from '@/components/RosePetals';

import roomLivingroom from '@/assets/room-livingroom.jpg';

const LivingRoom = () => {
  const { setScene, markVisited } = useMansionStore();

  useEffect(() => {
    markVisited('living-room');
  }, [markVisited]);

  return (
    <div className="min-h-[100dvh] bg-gradient-romantic relative overflow-hidden">
      <RosePetals count={8} />

      {/* Hero banner */}
      <div className="relative h-[30vh] sm:h-[40vh] overflow-hidden">
        <img src={roomLivingroom} alt="Living Room" className="w-full h-full object-cover" />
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
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <BookOpen className="w-10 h-10 sm:w-14 sm:h-14 mx-auto text-white mb-2 sm:mb-4 drop-shadow-lg" />
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-serif text-white mb-1 sm:mb-3 drop-shadow-2xl">
              Our <span className="font-script text-primary">Story</span>
            </h1>
            <p className="text-xs sm:text-lg text-white/70 font-serif drop-shadow-lg max-w-md mx-auto">
              Every chapter written with love, every word meant forever
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-8 sm:py-16">
        {/* Story timeline */}
        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line - only on desktop */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-primary/10 to-transparent hidden md:block" />

          <div className="space-y-8 sm:space-y-16">
            {stories.map((story, i) => (
              <motion.div
                key={i}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-8 w-5 h-5 rounded-full bg-primary border-4 border-background shadow-lg hidden md:block z-10" />

                <div className="md:ml-20 glass-strong rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 relative overflow-hidden group">
                  {/* Decorative background */}
                  <div className="absolute top-0 right-0 w-20 sm:w-32 h-20 sm:h-32 opacity-5 text-5xl sm:text-8xl">
                    {story.emoji}
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                      <span className="text-2xl sm:text-3xl">{story.emoji}</span>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-primary fill-primary" />
                        <span className="text-primary font-script text-lg sm:text-2xl">
                          Chapter {story.chapter}
                        </span>
                      </div>
                    </div>
                    <h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-foreground mb-3 sm:mb-6">
                      {story.title}
                    </h2>
                    <p className="text-sm sm:text-lg text-muted-foreground font-serif leading-relaxed">
                      {story.text}
                    </p>
                  </div>

                  {i < stories.length - 1 && (
                    <div className="absolute -bottom-4 sm:-bottom-8 left-1/2 -translate-x-1/2 z-20">
                      <Heart className="w-4 h-4 sm:w-6 sm:h-6 text-primary fill-primary animate-heartbeat" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Ending */}
        <motion.div
          className="text-center mt-12 sm:mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="rose-divider max-w-[150px] sm:max-w-xs mx-auto mb-4 sm:mb-6">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
          </div>
          <p className="text-xl sm:text-3xl font-script text-primary mb-2 sm:mb-4">...and our story continues forever</p>
          <p className="text-xs sm:text-base text-muted-foreground font-serif">🌹 Every day writes a new chapter 🌹</p>
        </motion.div>
      </div>
    </div>
  );
};

export default LivingRoom;
