import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { WalkState, Route, Friend } from '../types';
import { StorageService } from '../services/StorageService';

interface WalkContextType {
  walkState: WalkState;
  savedRoutes: Route[];
  savedFriends: Friend[];
  startWalk: () => void;
  endWalk: () => Promise<void>;
  addFriend: (friend: Friend) => void;
  addPointOfInterest: (name: string, latitude: number, longitude: number) => void;
  updatePath: (latitude: number, longitude: number) => void;
  loadSavedData: () => Promise<void>;
}

const WalkContext = createContext<WalkContextType | undefined>(undefined);

export const WalkProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [walkState, setWalkState] = useState<WalkState>({ isWalking: false });
  const [savedRoutes, setSavedRoutes] = useState<Route[]>([]);
  const [savedFriends, setSavedFriends] = useState<Friend[]>([]);

  const loadSavedData = async () => {
    const routes = await StorageService.getRoutes();
    setSavedRoutes(routes);
    const friends = routes.flatMap(route => route.friends);
    const uniqueFriends = friends.filter((friend, index, self) =>
      index === self.findIndex(f => f.id === friend.id)
    );
    setSavedFriends(uniqueFriends);
  };

  useEffect(() => {
    loadSavedData();
  }, []);

  const startWalk = () => {
    const newRoute: Route = {
      id: Date.now().toString(),
      startTime: Date.now(),
      path: [],
      friends: [],
      pointsOfInterest: [],
    };
    setWalkState({ isWalking: true, currentRoute: newRoute });
  };

  const endWalk = async () => {
    if (walkState.currentRoute) {
      const updatedRoute = { ...walkState.currentRoute, endTime: Date.now() };
      setWalkState({ isWalking: false, currentRoute: updatedRoute });
      try {
        // Guardar la ruta en storage
        const existingRoutes = await StorageService.getRoutes();
        await StorageService.saveRoutes([...existingRoutes, updatedRoute]);
        console.log('Ruta guardada:', updatedRoute);
        // Recargar datos guardados
        await loadSavedData();
      } catch (error) {
        console.error('Error guardando ruta:', error);
      }
    }
  };

  const addFriend = (friend: Friend) => {
    if (walkState.currentRoute) {
      const updatedRoute = {
        ...walkState.currentRoute,
        friends: [...walkState.currentRoute.friends, friend],
      };
      setWalkState({ ...walkState, currentRoute: updatedRoute });
      console.log('Amigo agregado:', friend);
    } else {
      console.warn('No hay ruta actual para agregar amigo');
    }
  };

  const addPointOfInterest = (name: string, latitude: number, longitude: number) => {
    if (walkState.currentRoute) {
      const poi = { id: Date.now().toString(), name, latitude, longitude };
      const updatedRoute = {
        ...walkState.currentRoute,
        pointsOfInterest: [...walkState.currentRoute.pointsOfInterest, poi],
      };
      setWalkState({ ...walkState, currentRoute: updatedRoute });
    }
  };

  const updatePath = (latitude: number, longitude: number) => {
    if (walkState.currentRoute) {
      const updatedRoute = {
        ...walkState.currentRoute,
        path: [...walkState.currentRoute.path, { latitude, longitude }],
      };
      setWalkState({ ...walkState, currentRoute: updatedRoute });
    }
  };

  return (
    <WalkContext.Provider value={{ walkState, savedRoutes, savedFriends, startWalk, endWalk, addFriend, addPointOfInterest, updatePath, loadSavedData }}>
      {children}
    </WalkContext.Provider>
  );
};

export const useWalk = () => {
  const context = useContext(WalkContext);
  if (!context) throw new Error('useWalk must be used within WalkProvider');
  return context;
};