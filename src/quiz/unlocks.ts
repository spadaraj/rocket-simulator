// Bonus missions are unlocked by prizes from the Space Quiz. This says whether one is open,
// and if not, how close the player is, in the same words the quiz uses.

import { MISSIONS } from '../missions/missions';
import type { Mission } from '../missions/types';
import { PRIZES, unlocked, type Prize } from './prizes';
import type { QuizSave } from './quiz';

export const isBonus = (m: Mission) => !!m.unlock;

/** The prize that unlocks a bonus mission. */
export const prizeFor = (m: Mission): Prize | undefined => PRIZES.find((p) => p.id === m.unlock);

/** The bonus missions a prize opens. */
export const missionsFor = (prizeId: string): Mission[] => MISSIONS.filter((m) => m.unlock === prizeId);

export interface MissionLock {
  locked: boolean;
  /** How to unlock it, as a short sentence. */
  how: string;
  have: number;
  goal: number;
}

export function missionLock(m: Mission, save: QuizSave): MissionLock {
  const p = prizeFor(m);
  if (!p) return { locked: false, how: '', have: 0, goal: 0 };
  return { locked: !unlocked(save, p), how: p.how, have: Math.min(p.have(save), p.goal), goal: p.goal };
}

/** The mission that comes after this one, if the player can play it. */
export function nextOpenMission(m: Mission, save: QuizSave): Mission | undefined {
  const next = MISSIONS[MISSIONS.indexOf(m) + 1];
  return next && !missionLock(next, save).locked ? next : undefined;
}

/** What to call a mission: "Mission 12", or "Bonus" for a quiz mission. */
export const missionLabel = (m: Mission) => (isBonus(m) ? 'Bonus' : `Mission ${MISSIONS.indexOf(m) + 1}`);
