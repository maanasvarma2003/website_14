import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart, X, Sparkles } from 'lucide-react';
import { useMansionStore } from '@/store/mansionStore';
import { useState, useEffect } from 'react';
import ParticleHearts from '@/components/ParticleHearts';
import RosePetals from '@/components/RosePetals';

import roomBedroom from '@/assets/room-bedroom.jpg';
import momentHug from '@/assets/moment-hug.jpg';
import momentKiss1 from '@/assets/moment-kiss1.png';
import momentTogether1 from '@/assets/moment-together1.png';
import momentKiss2 from '@/assets/moment-kiss2.png';
import momentTender from '@/assets/moment-tender.png';
import momentFestival from '@/assets/moment-festival.png';
import momentCuddle from '@/assets/moment-cuddle.png';
import momentEmbrace from '@/assets/moment-embrace.png';
import momentKiss3 from '@/assets/moment-kiss3.png';
import momentCheekKiss from '@/assets/moment-cheek-kiss.jpg';

const moments = [
  { src: momentHug, title: 'Warm Hugs', caption: 'The safest place in the world — your arms 🤗' },
  { src: momentKiss1, title: 'Our First Kiss', caption: 'A moment that stopped time forever 💋' },
  { src: momentTogether1, title: 'Together & Happy', caption: 'Just us, smiling, and that is enough 💕' },
  { src: momentKiss2, title: 'Stolen Kisses', caption: 'Every kiss writes a new chapter of us 💖' },
  { src: momentTender, title: 'Tender Moments', caption: 'When words are not needed, just your presence ✨' },
  { src: momentFestival, title: 'Festival Love', caption: 'Celebrating love in every season 🎉' },
  { src: momentCuddle, title: 'Sweet Cuddles', caption: 'Your shoulder is my favorite pillow 🌸' },
  { src: momentEmbrace, title: 'Tight Embrace', caption: 'Holding you like I never want to let go 🫂' },
  { src: momentKiss3, title: 'Rooftop Kiss', caption: 'Love that reaches the sky 💫' },
  { src: momentCheekKiss, title: 'Cheek Kisses', caption: 'The sweetest little surprises 😘' },
];

const Bedroom = () => {
  const { setScene, markVisited } = useMansionStore();
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    markVisited('bedroom');
  }, [markVisited]);

  return (
    <div className="min-h-[100dvh] bg-gradient-romantic relative overflow-hidden">
      <RosePetals count={8} />
      <ParticleHearts count={6} />

      {/* Hero */}
      <div className="relative h-[30vh] sm:h-[40vh] overflow-hidden">
        <img src={roomBedroom} alt="Bedroom" className="w-full h-full object-cover" />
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
            <Heart className="w-10 h-10 sm:w-14 sm:h-14 mx-auto text-white mb-2 sm:mb-4 drop-shadow-lg fill-primary" />
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-serif text-white mb-1 sm:mb-3 drop-shadow-2xl">
              Our <span className="font-script text-primary">Moments</span>
            </h1>
            <p className="text-xs sm:text-lg text-white/70 font-serif drop-shadow-lg max-w-md mx-auto">
              Hugs, kisses & cuddles — our little world of love
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-3 sm:px-6 py-8 sm:py-16">
        {/* Photo Grid - 2 cols on mobile, 3 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4 max-w-5xl mx-auto">
          {moments.map((moment, i) => (
            <motion.button
              key={i}
              onClick={() => setSelected(i)}
              className="group rounded-lg sm:rounded-2xl overflow-hidden shadow-lg room-card-hover bg-card border border-border"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 + 0.3 }}
            >
              <div className="overflow-hidden rounded-lg sm:rounded-2xl">
                <img
                  src={moment.src}
                  alt={moment.title}
                  className="w-full h-auto block group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-2 sm:p-4">
                <h3 className="text-[10px] sm:text-base font-script text-primary truncate">{moment.title}</h3>
                <p className="text-[9px] sm:text-sm text-muted-foreground font-serif line-clamp-1 hidden sm:block">{moment.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          className="text-center mt-10 sm:mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="rose-divider max-w-[150px] sm:max-w-xs mx-auto mb-4 sm:mb-6">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
          </div>
          <p className="text-lg sm:text-2xl font-script text-primary px-4">
            "Every hug from you feels like coming home"
          </p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setSelected(null)} />
            <motion.div
              className="relative z-10 max-w-2xl w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-card max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              <img
                src={moments[selected].src}
                alt={moments[selected].title}
                className="w-full max-h-[60vh] object-cover object-center"
              />
              <div className="p-4 sm:p-8 text-center">
                <h2 className="text-xl sm:text-3xl font-script text-primary mb-2">{moments[selected].title}</h2>
                <p className="text-sm sm:text-lg text-muted-foreground font-serif">{moments[selected].caption}</p>
                <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-primary fill-primary mx-auto mt-4 animate-heartbeat" />
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Bedroom;
