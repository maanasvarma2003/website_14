import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X, Image as ImageIcon, Heart, Sparkles, Calendar, Quote } from 'lucide-react';
import { useMansionStore } from '@/store/mansionStore';
import { memories } from '@/data/memories';
import { useState, useEffect } from 'react';
import ParticleHearts from '@/components/ParticleHearts';

import galleryFirstMet from '@/assets/gallery-first-met.png';
import galleryLunchDate from '@/assets/gallery-lunch-date.png';
import galleryOfficial from '@/assets/gallery-official.png';
import galleryFestival from '@/assets/gallery-festival.png';
import galleryMovie from '@/assets/gallery-movie.png';
import galleryShopping from '@/assets/gallery-shopping.png';
import galleryOuting from '@/assets/gallery-outing.png';
import galleryTravel from '@/assets/gallery-travel.png';
import galleryBirthday from '@/assets/gallery-birthday.png';
import roomGallery from '@/assets/room-gallery.jpg';

const imageMap: Record<string, string> = {
  'gallery-first-met': galleryFirstMet,
  'gallery-lunch-date': galleryLunchDate,
  'gallery-official': galleryOfficial,
  'gallery-festival': galleryFestival,
  'gallery-movie': galleryMovie,
  'gallery-shopping': galleryShopping,
  'gallery-outing': galleryOuting,
  'gallery-travel': galleryTravel,
  'gallery-birthday': galleryBirthday,
};

const GalleryRoom = () => {
  const { setScene, markVisited } = useMansionStore();
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    markVisited('gallery');
  }, [markVisited]);

  return (
    <div className="min-h-[100dvh] bg-gradient-romantic relative overflow-hidden">
      {/* Hero */}
      <div className="relative h-[30vh] sm:h-[40vh] overflow-hidden">
        <img src={roomGallery} alt="Gallery" className="w-full h-full object-cover" />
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
            <ImageIcon className="w-10 h-10 sm:w-14 sm:h-14 mx-auto text-white mb-2 sm:mb-4 drop-shadow-lg" />
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-serif text-white mb-1 sm:mb-3 drop-shadow-2xl">
              Memory <span className="font-script text-primary">Gallery</span>
            </h1>
            <p className="text-xs sm:text-lg text-white/70 font-serif drop-shadow-lg">
              {memories.length} precious moments frozen in time
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-3 sm:px-6 py-8 sm:py-16">
        {/* Grid - 2 cols on mobile, 3 on desktop */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-5xl mx-auto">
          {memories.map((memory, i) => (
            <motion.button
              key={memory.id}
              onClick={() => setSelected(i)}
              className="group rounded-lg sm:rounded-2xl overflow-hidden shadow-lg text-left room-card-hover bg-card border border-border"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="overflow-hidden rounded-lg sm:rounded-2xl">
                <img
                  src={imageMap[memory.imageKey]}
                  alt={memory.title}
                  className="w-full h-auto block group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-2 sm:p-4">
                <div className="flex items-center justify-between mb-0.5 sm:mb-1">
                  <h3 className="text-[10px] sm:text-base font-serif text-foreground truncate flex-1 mr-1">{memory.title}</h3>
                  <Heart className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-primary group-hover:fill-primary transition-all flex-shrink-0" />
                </div>
                <p className="text-[9px] sm:text-sm text-muted-foreground font-serif line-clamp-1 hidden sm:block">{memory.description}</p>
                <div className="flex items-center gap-1 mt-1 sm:mt-2 text-[8px] sm:text-xs text-muted-foreground font-sans">
                  <Calendar className="w-2 h-2 sm:w-3 sm:h-3" />
                  <span>{memory.date}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Gallery quote */}
        <motion.div
          className="text-center mt-10 sm:mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="rose-divider max-w-[150px] sm:max-w-xs mx-auto mb-4 sm:mb-6">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
          </div>
          <p className="text-lg sm:text-2xl font-script text-primary mb-1 sm:mb-2 px-4">
            "Every picture tells our story"
          </p>
          <p className="text-xs sm:text-base text-muted-foreground font-serif">🌹 Moments worth more than words 🌹</p>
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
              className="relative z-10 max-w-4xl w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-card max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              <ParticleHearts count={10} />
              <img
                src={imageMap[memories[selected].imageKey]}
                alt={memories[selected].title}
                className="w-full max-h-[40vh] sm:max-h-[60vh] object-cover"
              />
              <div className="p-4 sm:p-8">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-primary fill-primary flex-shrink-0" />
                  <h2 className="text-xl sm:text-3xl font-serif text-foreground">
                    {memories[selected].title}
                  </h2>
                </div>
                <p className="text-sm sm:text-lg text-muted-foreground font-serif mb-3 sm:mb-4">
                  {memories[selected].description}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground font-sans">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    {memories[selected].date}
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-primary font-serif italic">
                    <Quote className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                    {memories[selected].quote}
                  </div>
                </div>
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

export default GalleryRoom;
