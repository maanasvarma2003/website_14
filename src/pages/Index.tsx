import { AnimatePresence, motion } from 'framer-motion';
import { useMansionStore } from '@/store/mansionStore';
import { lazy, Suspense } from 'react';

const Landing = lazy(() => import('@/components/Landing'));
const MansionNav = lazy(() => import('@/components/MansionNav'));
const LivingRoom = lazy(() => import('@/components/rooms/LivingRoom'));
const Bedroom = lazy(() => import('@/components/rooms/Bedroom'));
const GalleryRoom = lazy(() => import('@/components/rooms/GalleryRoom'));
const Balcony = lazy(() => import('@/components/rooms/Balcony'));
const Library = lazy(() => import('@/components/rooms/Library'));
const SecretRoom = lazy(() => import('@/components/SecretRoom'));

const sceneComponents: Record<string, React.ComponentType> = {
  landing: Landing,
  mansion: MansionNav,
  'living-room': LivingRoom,
  bedroom: Bedroom,
  gallery: GalleryRoom,
  balcony: Balcony,
  library: Library,
  secret: SecretRoom,
};

const Index = () => {
  const currentScene = useMansionStore((s) => s.currentScene);
  const SceneComponent = sceneComponents[currentScene];

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="min-h-screen"
        >
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[hsl(240,50%,3%)] text-white">Loading...</div>}>
            <SceneComponent />
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Index;
