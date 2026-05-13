// --- Golf-related types ---
export type Club =
  | 'Driver' | '3-trä' | 'Trä-5'
  | '4-järn' | '5-järn' | '6-järn' | '7-järn' | '8-järn' | '9-järn'
  | 'Pitch' | 'Sandwedge'  | '50 grader' | '56 grader' | '60 grader'| 'Putter';

export type Direction = 'vänster' | 'rakt' | 'höger';
export type Curve = 'ingen' | 'draw' | 'fade';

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
  timestamp: number;
  completed: boolean;
}