import { create } from 'zustand';

export type Scene =
  | 'landing'
  | 'mansion'
  | 'living-room'
  | 'bedroom'
  | 'gallery'
  | 'balcony'
  | 'library'
  | 'secret';

interface MansionStore {
  currentScene: Scene;
  visitedRooms: string[];
  setScene: (scene: Scene) => void;
  markVisited: (room: string) => void;
  allRoomsVisited: () => boolean;
}

export const useMansionStore = create<MansionStore>((set, get) => ({
  currentScene: 'landing',
  visitedRooms: [],
  setScene: (scene) => set({ currentScene: scene }),
  markVisited: (room) =>
    set((state) => ({
      visitedRooms: state.visitedRooms.includes(room)
        ? state.visitedRooms
        : [...state.visitedRooms, room],
    })),
  allRoomsVisited: () => {
    const required = ['living-room', 'bedroom', 'gallery', 'balcony', 'library'];
    return required.every((r) => get().visitedRooms.includes(r));
  },
}));
