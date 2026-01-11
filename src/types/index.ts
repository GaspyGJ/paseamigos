export interface Friend {
  id: string;
  name: string;
  notes: string;
  photo?: string; // base64
  latitude: number;
  longitude: number;
  timestamp: number;
}

export interface Route {
  id: string;
  startTime: number;
  endTime?: number;
  path: { latitude: number; longitude: number }[];
  friends: Friend[];
  pointsOfInterest: { id: string; name: string; latitude: number; longitude: number }[];
}

export interface WalkState {
  isWalking: boolean;
  currentRoute?: Route;
}

export interface Settings {
  profilePhoto?:  string | null | undefined; // base64
}

export type RoutesStackParamList = {
  Rutas: undefined;
  RouteMap: { selectedRoute: Route };
};