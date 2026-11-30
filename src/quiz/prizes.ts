// What the Space Quiz wins: new rockets for the Sandbox, and badges for the trophy shelf.
// Every prize is a count to reach (stars, a streak, questions known), so the shelf can show
// how close it is.

import { QUESTIONS } from './questions';
import { TRIPS, bestStars, quizStars, type QuizSave } from './quiz';

export interface Prize {
  id: string;
  kind: 'rocket' | 'badge';
  emoji: string;
  title: string;
  /** How to win it, in a few words. */
  how: string;
  goal: number;
  /** How far along the save is, counted the same way as the goal. */
  have: (s: QuizSave) => number;
  /** Rockets: the id of the prize rocket in src/data/catalog.ts. */
  rocketId?: string;
}

export const PRIZES: Prize[] = [
  { id: 'saturn-ib', kind: 'rocket', rocketId: 'saturn-ib', emoji: '🚀', title: 'Saturn IB', how: 'Get 5 right in a row', goal: 5, have: (s) => s.bestStreak },
  { id: 'soyuz', kind: 'rocket', rocketId: 'soyuz', emoji: '🚀', title: 'Soyuz', how: 'Earn 8 quiz stars', goal: 8, have: quizStars },
  { id: 'new-glenn', kind: 'rocket', rocketId: 'new-glenn', emoji: '🚀', title: 'New Glenn', how: 'Get 10 right in a row', goal: 10, have: (s) => s.bestStreak },
  { id: 'cadet', kind: 'badge', emoji: '🎓', title: 'Quiz Cadet', how: 'Finish a quiz', goal: 1, have: (s) => s.rounds },
  ...TRIPS.map(
    (t): Prize => ({ id: `ace-${t.id}`, kind: 'badge', emoji: t.emoji, title: `${t.title.replace(/^The /, '')} Ace`, how: `3 stars in ${t.title}`, goal: 3, have: (s) => bestStars(s, t.id) }),
  ),
  { id: 'brain', kind: 'badge', emoji: '🧠', title: 'Big Brain', how: 'Know 60 questions', goal: 60, have: (s) => s.mastered.length },
  { id: 'unstoppable', kind: 'badge', emoji: '🔥', title: 'Unstoppable', how: 'Get 15 right in a row', goal: 15, have: (s) => s.bestStreak },
  { id: 'professor', kind: 'badge', emoji: '👑', title: 'Space Professor', how: 'Know every question', goal: QUESTIONS.length, have: (s) => s.mastered.length },
];

export const won = (s: QuizSave, p: Prize) => p.have(s) >= p.goal;

/** Rockets and bonus missions open when they are won, or when a grown-up unlocked everything. */
export const unlocked = (s: QuizSave, p: Prize) => s.unlockAll || won(s, p);

/** Prizes won between two saves: what an answer or a finished round just unlocked. */
export const newlyWon = (before: QuizSave, after: QuizSave): Prize[] => PRIZES.filter((p) => !won(before, p) && won(after, p));

/** Ids of the prize rockets won so far. */
export const wonRocketIds = (s: QuizSave): Set<string> => new Set(PRIZES.filter((p) => p.rocketId && unlocked(s, p)).map((p) => p.rocketId!));

/** The prize that unlocks a rocket (for the "how to win it" line on a locked rocket). */
export const prizeForRocket = (rocketId: string) => PRIZES.find((p) => p.rocketId === rocketId);
