export interface Drone {
  id: string;
  status: 'active' | 'charging' | 'offline' | 'maintenance';
  battery: number;
  lat: number;
  lng: number;
  altitude: number;
  speed: number;
  lastUpdated: string;
}
