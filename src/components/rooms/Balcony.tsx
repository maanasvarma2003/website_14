import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Star, Heart, Rocket, Globe, TreePine } from 'lucide-react';
import { useMansionStore } from '@/store/mansionStore';
import { useEffect } from 'react';
import RosePetals from '@/components/RosePetals';

import roomBalcony from '@/assets/room-balcony.jpg';

const dreams = [
  { text: "Travel the world together, hand in hand, heart to heart", emoji: "✈️", icon: Globe },
  { text: "Build our dream home with a garden full of roses", emoji: "🏡", icon: TreePine },
  { text: "Watch a thousand more sunsets painting the sky for us", emoji: "🌅", icon: Star },
  { text: "Dance in the rain on every single anniversary", emoji: "💃", icon: Heart },
  { text: "Write our love story for the next generation to read", emoji: "📝", icon: Sparkles },
  { text: "Grow old together, still laughing at our inside jokes", emoji: "👴", icon: Heart },
  { text: "Stargaze from a mountaintop on our anniversary", emoji: "⭐", icon: Sparkles },
  { text: "Plant a rose garden that blooms every Valentine's Day", emoji: "🌹", icon: Heart },
  { text: "Cook together on Sunday mornings with music playing", emoji: "🍳", icon: Star },
  
];

const Balcony = () => {
  const { setScene, markVisited } = useMansionStore();

  useEffect(() => {
    markVisited('balcony');
  }, [markVisited]);

  return (
    <div className="min-h-[100dvh] bg-gradient-romantic relative overflow-hidden">
      <RosePetals count={6} />

      {/* Sparkle stars - fewer on mobile */}
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-twinkle text-accent"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            fontSize: `${Math.random() * 8 + 6}px`,
            opacity: 0.3,
          }}
        >
          ✦
        </div>
      ))}

      {/* Hero */}
      <div className="relative h-[30vh] sm:h-[40vh] overflow-hidden">
        <img src={roomBalcony} alt="Balcony" className="w-full h-full object-cover" />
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
            <Sparkles className="w-10 h-10 sm:w-14 sm:h-14 mx-auto text-accent mb-2 sm:mb-4 drop-shadow-lg" />
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-serif text-white mb-1 sm:mb-3 drop-shadow-2xl">
              Future <span className="font-script text-primary">Dreams</span>
            </h1>
            <p className="text-xs sm:text-lg text-white/70 font-serif drop-shadow-lg max-w-md mx-auto">
              All the beautiful tomorrows we'll share together
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-8 sm:py-16">
        <div className="max-w-3xl mx-auto space-y-3 sm:space-y-5">
          {dreams.map((dream, i) => {
            const Icon = dream.icon;
            return (
              <motion.div
                key={i}
                className="glass-strong rounded-xl sm:rounded-2xl p-4 sm:p-6 flex items-center gap-3 sm:gap-5 group room-card-hover"
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
              >
                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center flex-shrink-0 border border-primary/10">
                  <span className="text-lg sm:text-2xl">{dream.emoji}</span>
                </div>
                <p className="text-sm sm:text-lg font-serif text-foreground flex-1">{dream.text}</p>
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary/40 group-hover:text-primary transition-colors flex-shrink-0" />
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="text-center mt-12 sm:mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="rose-divider max-w-[150px] sm:max-w-xs mx-auto mb-4 sm:mb-6">
            <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-primary fill-primary" />
          </div>
          <Heart className="w-7 h-7 sm:w-10 sm:h-10 text-primary fill-primary mx-auto mb-3 sm:mb-4 animate-heartbeat" />
          <p className="text-xl sm:text-3xl font-script text-primary mb-1 sm:mb-2 px-4">
            Every dream is sweeter because it includes you
          </p>
          <p className="text-xs sm:text-base text-muted-foreground font-serif">🌹 Our future is written in the stars 🌹</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Balcony;
