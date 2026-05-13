// --- Golf-related types ---
export type Club =
  | 'Driver' | 'Trä-3' | 'Trä-5' | 'Hybrid'
  | 'Järn-4' | 'Järn-5' | 'Järn-6' | 'Järn-7' | 'Järn-8' | 'Järn-9'
  | 'Pitch' | 'Sandwedge'  | '50 grader' | '56 grader' | '60 grader'| 'Putter';

export type Direction = 'vänster' | 'rakt' | 'höger';
export type Curve = 'hook' | 'draw' | 'straight' | 'fade' | 'slice';
export type Strike = 'duff' | 'topp' | 'tå' | 'sweet';
export type SwingPower = '20%' | '40%' | '60%' | '80%' | '100%';

// --- Position and shot types ---
export interface GpsPos { lat: number; lng: number }

export interface Shot {
  id: string;
  club: Club;
  startPos: GpsPos;
  endPos?: GpsPos;
  distanceM?: number;
  direction?: Direction;
  curve?: Curve;
  strike?: Strike;
  swingPower?: SwingPower;
  timestamp: number;
  completed: boolean;
}