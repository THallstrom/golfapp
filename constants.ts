import { Club, Direction } from './types';

// --- Club and option lists ---
export const CLUBS: Club[] = [
  'Driver', '3-trä', 'Trä-5',
  '4-järn', '5-järn', '6-järn', '7-järn', '8-järn', '9-järn',
  'Pitch', 'Sandwedge', '50 grader', '56 grader', '60 grader', 'Putter'
];

export const DIRECTIONS: Direction[] = ['vänster', 'rakt', 'höger'];

// --- Storage ---
export const STORAGE_KEY = 'golf_shots_v1';