import { Shot, Club, Direction, Curve, Strike, SwingPower } from './types';

const BASE = Date.now() - 86400000 * 14;
let n = 0;

function s(
  club: Club,
  distanceM: number,
  direction?: Direction,
  curve?: Curve,
  strike?: Strike,
  swingPower?: SwingPower
): Shot {
  n++;
  return {
    id: String(n),
    club,
    startPos: { lat: 59.329, lng: 18.068 },
    endPos:   { lat: 59.330, lng: 18.069 },
    distanceM,
    direction,
    curve,
    strike,
    swingPower,
    timestamp: BASE + n * 150000,
    completed: true,
  };
}

export const testShots: Shot[] = [
  // Driver (16 slag)
  s('Driver', 248, 'rakt',    'straight', 'sweet'),
  s('Driver', 231, 'höger',   'fade',     'sweet'),
  s('Driver', 255, 'rakt',    'draw',     'sweet'),
  s('Driver', 219, 'vänster', 'hook',     'topp'),
  s('Driver', 241, 'rakt',    'straight', 'sweet'),
  s('Driver', 237, 'höger',   'slice',    'tå'),
  s('Driver', 252, 'rakt',    'draw',     'sweet'),
  s('Driver', 228, 'rakt',    'straight', 'sweet'),
  s('Driver', 244, 'höger',   'fade',     'sweet'),
  s('Driver', 209, 'vänster', 'hook',     'duff'),
  s('Driver', 258, 'rakt',    'straight', 'sweet'),
  s('Driver', 235, 'rakt',    'draw',     'sweet'),
  s('Driver', 247, 'höger',   'fade',     'tå'),
  s('Driver', 222, 'rakt',    'straight', 'sweet'),
  s('Driver', 239, 'rakt',    'straight', 'sweet'),
  s('Driver', 261, 'rakt',    'draw',     'sweet'),

  // Trä-3 (8 slag)
  s('Trä-3', 214, 'rakt',    'straight', 'sweet'),
  s('Trä-3', 207, 'höger',   'fade',     'sweet'),
  s('Trä-3', 219, 'rakt',    'draw',     'sweet'),
  s('Trä-3', 198, 'vänster', 'hook',     'topp'),
  s('Trä-3', 211, 'rakt',    'straight', 'sweet'),
  s('Trä-3', 205, 'rakt',    'fade',     'tå'),
  s('Trä-3', 222, 'rakt',    'straight', 'sweet'),
  s('Trä-3', 201, 'höger',   'fade',     'sweet'),

  // Hybrid (8 slag)
  s('Hybrid', 183, 'rakt',    'straight', 'sweet'),
  s('Hybrid', 176, 'höger',   'fade',     'sweet'),
  s('Hybrid', 188, 'rakt',    'draw',     'sweet'),
  s('Hybrid', 171, 'vänster', 'draw',     'topp'),
  s('Hybrid', 185, 'rakt',    'straight', 'sweet'),
  s('Hybrid', 179, 'rakt',    'straight', 'tå'),
  s('Hybrid', 191, 'rakt',    'straight', 'sweet'),
  s('Hybrid', 174, 'höger',   'fade',     'sweet'),

  // Järn-5 (7 slag)
  s('Järn-5', 162, 'rakt',    'straight', 'sweet'),
  s('Järn-5', 157, 'höger',   'fade',     'sweet'),
  s('Järn-5', 165, 'rakt',    'straight', 'sweet'),
  s('Järn-5', 149, 'vänster', 'draw',     'duff'),
  s('Järn-5', 160, 'rakt',    'straight', 'sweet'),
  s('Järn-5', 155, 'rakt',    'fade',     'tå'),
  s('Järn-5', 167, 'rakt',    'straight', 'sweet'),

  // Järn-6 (8 slag)
  s('Järn-6', 151, 'rakt',    'straight', 'sweet'),
  s('Järn-6', 146, 'höger',   'fade',     'sweet'),
  s('Järn-6', 154, 'rakt',    'draw',     'sweet'),
  s('Järn-6', 139, 'vänster', 'hook',     'topp'),
  s('Järn-6', 149, 'rakt',    'straight', 'sweet'),
  s('Järn-6', 143, 'höger',   'fade',     'tå'),
  s('Järn-6', 157, 'rakt',    'straight', 'sweet'),
  s('Järn-6', 148, 'rakt',    'straight', 'sweet'),

  // Järn-7 (12 slag)
  s('Järn-7', 141, 'rakt',    'straight', 'sweet'),
  s('Järn-7', 136, 'höger',   'fade',     'sweet'),
  s('Järn-7', 144, 'rakt',    'draw',     'sweet'),
  s('Järn-7', 128, 'vänster', 'hook',     'topp'),
  s('Järn-7', 139, 'rakt',    'straight', 'sweet'),
  s('Järn-7', 133, 'höger',   'fade',     'tå'),
  s('Järn-7', 146, 'rakt',    'straight', 'sweet'),
  s('Järn-7', 137, 'rakt',    'straight', 'sweet'),
  s('Järn-7', 142, 'rakt',    'draw',     'sweet'),
  s('Järn-7', 131, 'vänster', 'draw',     'duff'),
  s('Järn-7', 145, 'rakt',    'straight', 'sweet'),
  s('Järn-7', 138, 'höger',   'fade',     'sweet'),

  // Järn-8 (9 slag)
  s('Järn-8', 129, 'rakt',    'straight', 'sweet'),
  s('Järn-8', 124, 'höger',   'fade',     'sweet'),
  s('Järn-8', 132, 'rakt',    'draw',     'sweet'),
  s('Järn-8', 117, 'vänster', 'hook',     'topp'),
  s('Järn-8', 127, 'rakt',    'straight', 'sweet'),
  s('Järn-8', 121, 'höger',   'fade',     'tå'),
  s('Järn-8', 134, 'rakt',    'straight', 'sweet'),
  s('Järn-8', 125, 'rakt',    'straight', 'sweet'),
  s('Järn-8', 119, 'rakt',    'draw',     'duff'),

  // Järn-9 (8 slag)
  s('Järn-9', 118, 'rakt',    'straight', 'sweet'),
  s('Järn-9', 113, 'höger',   'fade',     'sweet'),
  s('Järn-9', 121, 'rakt',    'draw',     'sweet'),
  s('Järn-9', 107, 'vänster', 'hook',     'topp'),
  s('Järn-9', 116, 'rakt',    'straight', 'sweet'),
  s('Järn-9', 110, 'höger',   'fade',     'tå'),
  s('Järn-9', 123, 'rakt',    'straight', 'sweet'),
  s('Järn-9', 114, 'rakt',    'straight', 'sweet'),

  // Pitch (8 slag, med kraft)
  s('Pitch', 112, 'rakt', 'straight', 'sweet', '100%'),
  s('Pitch', 98,  'rakt', 'straight', 'sweet', '80%'),
  s('Pitch', 84,  'rakt', 'straight', 'sweet', '80%'),
  s('Pitch', 71,  'rakt', 'straight', 'sweet', '60%'),
  s('Pitch', 107, 'höger','fade',     'tå',    '100%'),
  s('Pitch', 93,  'rakt', 'straight', 'sweet', '80%'),
  s('Pitch', 78,  'rakt', 'draw',     'sweet', '60%'),
  s('Pitch', 63,  'rakt', 'straight', 'duff',  '60%'),

  // 50 grader (8 slag, med kraft)
  s('50 grader', 95,  'rakt',    'straight', 'sweet', '100%'),
  s('50 grader', 82,  'rakt',    'straight', 'sweet', '80%'),
  s('50 grader', 70,  'rakt',    'straight', 'sweet', '80%'),
  s('50 grader', 58,  'rakt',    'straight', 'sweet', '60%'),
  s('50 grader', 90,  'höger',   'fade',     'tå',    '100%'),
  s('50 grader', 76,  'rakt',    'straight', 'sweet', '80%'),
  s('50 grader', 64,  'rakt',    'draw',     'sweet', '60%'),
  s('50 grader', 48,  'vänster', 'draw',     'duff',  '40%'),

  // 56 grader (8 slag, med kraft)
  s('56 grader', 78,  'rakt',    'straight', 'sweet', '100%'),
  s('56 grader', 66,  'rakt',    'straight', 'sweet', '80%'),
  s('56 grader', 54,  'rakt',    'straight', 'sweet', '60%'),
  s('56 grader', 42,  'rakt',    'straight', 'sweet', '40%'),
  s('56 grader', 73,  'höger',   'fade',     'tå',    '100%'),
  s('56 grader', 61,  'rakt',    'straight', 'sweet', '80%'),
  s('56 grader', 49,  'rakt',    'draw',     'sweet', '60%'),
  s('56 grader', 35,  'rakt',    'straight', 'duff',  '40%'),

  // 60 grader (6 slag, med kraft)
  s('60 grader', 58,  'rakt',    'straight', 'sweet', '80%'),
  s('60 grader', 46,  'rakt',    'straight', 'sweet', '60%'),
  s('60 grader', 36,  'rakt',    'straight', 'sweet', '40%'),
  s('60 grader', 27,  'rakt',    'straight', 'sweet', '20%'),
  s('60 grader', 53,  'höger',   'fade',     'tå',    '80%'),
  s('60 grader', 41,  'rakt',    'draw',     'sweet', '60%'),

  // Putter visas ej i statistik (distanceM finns men räknas bort)
];
