import { motion } from "framer-motion";
import { Sofa, Mail, Image, Moon, BookOpen, Lock, Sparkles, Heart, Crown, Flower2, ArrowLeft } from 'lucide-react';
import { useMansionStore, type Scene } from '@/store/mansionStore';
import RosePetals from './RosePetals';
import ParticleHearts from './ParticleHearts';
import { Progress } from '@/components/ui/progress';

import couplePhoto from '@/assets/couple-photo.jpg';
import roomLivingroom from '@/assets/room-livingroom.jpg';
import roomBedroom from '@/assets/room-bedroom.jpg';
import roomGallery from '@/assets/room-gallery.jpg';
import roomBalcony from '@/assets/room-balcony.jpg';
import roomLibrary from '@/assets/room-library.jpg';

const rooms: {
  id: Scene;
  name: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  emoji: string;
  image: string;
  color: string;
}[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    subtitle: 'Our Story',
    description: 'Follow our love story chapter by chapter, from the first glance to forever.',
    icon: Sofa,
    emoji: '📖',
    image: roomLivingroom,
    color: 'from-primary/20 to-transparent',
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    subtitle: 'Our Intimate Moments',
    description: 'Our small moments filled with hugs, kisses, and cuddles — pure love.',
    icon: Mail,
    emoji: '💌',
    image: roomBedroom,
    color: 'from-rose-glow/20 to-transparent',
  },
  {
    id: 'gallery',
    name: 'Gallery',
    subtitle: 'Memory Gallery',
    description: 'Our most precious moments captured in time, preserved in love forever.',
    icon: Image,
    emoji: '🖼️',
    image: roomGallery,
    color: 'from-gold/20 to-transparent',
  },
  {
    id: 'balcony',
    name: 'Balcony',
    subtitle: 'Future Dreams',
    description: 'All the beautiful tomorrows we\'ll share together under starlit skies.',
    icon: Moon,
    emoji: '🌙',
    image: roomBalcony,
    color: 'from-accent/20 to-transparent',
  },
  {
    id: 'library',
    name: 'Library',
    subtitle: '50 Reasons I Love You',
    description: 'A book of reasons why my heart chose you, and would choose you again.',
    icon: BookOpen,
    emoji: '📚',
    image: roomLibrary,
    color: 'from-primary/20 to-transparent',
  },
];

const MansionNav = () => {
  const { setScene, visitedRooms, allRoomsVisited } = useMansionStore();
  const visitedCount = visitedRooms.length;
  const totalRooms = rooms.length;
  const progressPercent = (visitedCount / totalRooms) * 100;

  return (
    <div className="min-h-[100dvh] bg-gradient-romantic relative overflow-hidden">
      <RosePetals count={12} />
      <ParticleHearts count={8} />

      {/* Decorative corner roses - hidden on very small screens */}
      <div className="absolute top-4 left-4 text-2xl sm:text-3xl opacity-20 animate-float-gentle z-0 hidden sm:block">🌹</div>
      <div className="absolute top-4 right-4 text-2xl sm:text-3xl opacity-20 animate-float-gentle z-0 hidden sm:block" style={{ animationDelay: '2s' }}>🌹</div>
      <div className="absolute bottom-4 left-4 text-2xl sm:text-3xl opacity-20 animate-float-gentle z-0 hidden sm:block" style={{ animationDelay: '4s' }}>🌹</div>
      <div className="absolute bottom-4 right-4 text-2xl sm:text-3xl opacity-20 animate-float-gentle z-0 hidden sm:block" style={{ animationDelay: '6s' }}>🌹</div>

      <div className="relative z-10">
        {/* Hero Section */}
        <div className="relative h-[55vh] sm:h-[60vh] md:h-[70vh] overflow-hidden">
          <img
            src={couplePhoto}
            alt="Our Love Story"
            className="w-full h-full object-contain"
            style={{ objectPosition: '50% 20%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-background/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
          
          {/* Back button */}
          <motion.button
            onClick={() => setScene('landing')}
            className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center gap-1.5 sm:gap-2 text-white/80 hover:text-white font-serif text-sm sm:text-lg transition-colors backdrop-blur-sm bg-black/20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            Home
          </motion.button>

          <div className="absolute inset-0 flex items-center justify-center px-4">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.div
                className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Crown className="w-5 h-5 sm:w-8 sm:h-8 text-accent drop-shadow-lg" />
                <Heart className="w-8 h-8 sm:w-12 sm:h-12 text-primary fill-primary drop-shadow-lg" />
                <Crown className="w-5 h-5 sm:w-8 sm:h-8 text-accent drop-shadow-lg" />
              </motion.div>
              <h1 className="text-3xl sm:text-5xl md:text-8xl font-serif text-primary mb-1 sm:mb-3 drop-shadow-2xl" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.7)' }}>
                The Loveverse
              </h1>
              <h2 className="text-2xl sm:text-4xl md:text-7xl font-script text-primary drop-shadow-2xl" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.7)' }}>
                Mansion
              </h2>
              <p className="text-xs sm:text-base md:text-lg text-primary/80 font-serif mt-2 sm:mt-4 max-w-md mx-auto drop-shadow-lg px-4" style={{ textShadow: '0 1px 6px rgba(0,0,0,0.8)' }}>
                Each room holds a piece of our story. Explore them all to unlock a secret.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-8">
          <motion.div
            className="max-w-2xl mx-auto glass-strong rounded-2xl p-4 sm:p-6 -mt-10 sm:-mt-16 relative z-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Flower2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                <span className="font-serif text-foreground text-sm sm:text-base">Exploration Progress</span>
              </div>
              <span className="text-xs sm:text-sm font-sans text-muted-foreground">
                {visitedCount}/{totalRooms}
              </span>
            </div>
            <Progress value={progressPercent} className="h-2 sm:h-3" />
            <div className="flex items-center justify-center gap-2 sm:gap-3 mt-3 sm:mt-4">
              {rooms.map((room) => {
                const visited = visitedRooms.includes(room.id);
                return (
                  <div key={room.id} className="flex flex-col items-center gap-0.5 sm:gap-1">
                    <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all ${
                      visited
                        ? 'bg-primary text-primary-foreground shadow-lg'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {visited ? <Heart className="w-3 h-3 sm:w-4 sm:h-4 fill-current" /> : <room.icon className="w-3 h-3 sm:w-4 sm:h-4" />}
                    </div>
                    <span className="text-[8px] sm:text-[10px] font-sans text-muted-foreground hidden sm:block">{room.name}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Room Cards Grid */}
        <div className="container mx-auto px-4 sm:px-6 pb-10 sm:pb-16">
          <motion.div
            className="text-center mb-6 sm:mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="rose-divider max-w-[150px] sm:max-w-xs mx-auto mb-3 sm:mb-4">
              <span className="text-primary text-base sm:text-lg">🌹</span>
            </div>
            <p className="text-muted-foreground font-serif text-sm sm:text-lg">Choose a room to explore</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            {rooms.map((room, i) => {
              const Icon = room.icon;
              const visited = visitedRooms.includes(room.id);
              return (
                <motion.button
                  key={room.id}
                  onClick={() => setScene(room.id)}
                  className="group rounded-2xl sm:rounded-3xl overflow-hidden text-left room-card-hover relative bg-card border border-border"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.5 }}
                >
                  {/* Room Image */}
                  <div className="relative h-36 sm:h-48 overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${room.color}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    
                    {/* Visited badge */}
                    {visited && (
                      <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-primary text-primary-foreground px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-sans flex items-center gap-1 shadow-lg">
                        <Heart className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
                        Explored
                      </div>
                    )}

                    {/* Room emoji */}
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 text-xl sm:text-2xl drop-shadow-lg">{room.emoji}</div>
                  </div>

                  {/* Room Content */}
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-xl font-serif text-foreground truncate">{room.name}</h3>
                        <p className="text-xs sm:text-sm font-script text-primary">{room.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground font-serif mt-2 sm:mt-3 leading-relaxed line-clamp-2">
                      {room.description}
                    </p>
                    <div className="mt-3 sm:mt-4 flex items-center gap-2 text-primary text-xs sm:text-sm font-serif group-hover:gap-3 transition-all">
                      <span>Enter Room</span>
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Secret Room Unlock */}
          {allRoomsVisited() && (
            <motion.div
              className="text-center mt-12 sm:mt-20 px-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 100 }}
            >
              <motion.div
                className="inline-flex flex-col items-center gap-3 sm:gap-4 glass-strong rounded-2xl sm:rounded-3xl p-6 sm:p-10"
                animate={{ boxShadow: ['0 0 30px hsl(350 80% 60% / 0.2)', '0 0 60px hsl(350 80% 60% / 0.4)', '0 0 30px hsl(350 80% 60% / 0.2)'] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Lock className="w-8 h-8 sm:w-10 sm:h-10 text-accent animate-heartbeat" />
                <p className="font-serif text-sm sm:text-lg text-foreground">A secret has been unlocked...</p>
                <motion.button
                  onClick={() => setScene('secret')}
                  className="inline-flex items-center gap-2 sm:gap-3 px-6 py-3 sm:px-10 sm:py-5 bg-primary text-primary-foreground rounded-full font-serif text-base sm:text-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
                  Discover the Secret 🌹
                </motion.button>
              </motion.div>
            </motion.div>
          )}

          {/* Footer quote */}
          <motion.div
            className="text-center mt-12 sm:mt-20 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <div className="rose-divider max-w-[150px] sm:max-w-xs mx-auto mb-4 sm:mb-6">
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-primary fill-primary" />
            </div>
            <p className="text-base sm:text-xl font-script text-primary mb-1 sm:mb-2">
              "In all the world, there is no heart for me like yours."
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground font-serif">— Maya Angelou</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MansionNav;
