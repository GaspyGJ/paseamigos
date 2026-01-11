import AsyncStorage from '@react-native-async-storage/async-storage';
import { Friend, Route, Settings } from '../types';
import { STORAGE_KEYS } from '../utils/constants';

export class StorageService {
  // Friends
  static async saveFriends(friends: Friend[]): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.FRIENDS, JSON.stringify(friends));
  }

  static async getFriends(): Promise<Friend[]> {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.FRIENDS);
    return data ? JSON.parse(data) : [];
  }

  // Routes
  static async saveRoutes(routes: Route[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ROUTES, JSON.stringify(routes));
      console.log('Rutas guardadas:', routes.length);
    } catch (error) {
      console.error('Error guardando rutas:', error);
    }
  }

  static async getRoutes(): Promise<Route[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.ROUTES);
      const routes = data ? JSON.parse(data) : [];
      console.log('Rutas cargadas:', routes.length);
      return routes;
    } catch (error) {
      console.error('Error cargando rutas:', error);
      return [];
    }
  }

  // Settings
  static async saveSettings(settings: Settings): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      console.log('Configuración guardada');
    } catch (error) {
      console.error('Error guardando configuración:', error);
    }
  }

  static async getSettings(): Promise<Settings> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      const settings = data ? JSON.parse(data) : {};
      console.log('Configuración cargada');
      return settings;
    } catch (error) {
      console.error('Error cargando configuración:', error);
      return {};
    }
  }

  // Reset all data
  static async resetData(): Promise<void> {
    await AsyncStorage.multiRemove([STORAGE_KEYS.FRIENDS, STORAGE_KEYS.ROUTES, STORAGE_KEYS.SETTINGS]);
  }
}