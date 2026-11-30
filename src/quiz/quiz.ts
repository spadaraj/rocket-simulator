// The Space Quiz: topics, drawing a round of questions, scoring it, and what is saved on the
// device. No UI in here. Prizes (the rockets and badges the quiz wins) are in prizes.ts.

import type { Level } from '../missions/level';
import { QUESTIONS, type Question, type TopicId } from './questions';

/** A quiz trip: one topic, or the mix of them all. */
export type TripId = TopicId | 'mix';

export interface Trip {
  id: TripId;
  emoji: string;
  title: string;
  blurb: string;
  /** Where the quiz rocket is flying to on this trip. */
  goal: string;
}

export const TRIPS: Trip[] = [
  { id: 'rockets', emoji: '🚀', title: 'Rockets', blurb: 'Famous rockets and their parts', goal: '🛰️' },
  { id: 'science', emoji: '🔧', title: 'How Rockets Work', blurb: 'Push, weight, orbits and coming home', goal: '🌍' },
  { id: 'moon', emoji: '🌕', title: 'The Moon', blurb: 'Craters, Apollo and moonwalkers', goal: '🌕' },
  { id: 'planets', emoji: '🪐', title: 'Planets', blurb: 'Our solar system', goal: '🪐' },
  { id: 'explorers', emoji: '👩‍🚀', title: 'Space Explorers', blurb: 'Astronauts, rovers and telescopes', goal: '🛸' },
  { id: 'stars', emoji: '⭐', title: 'Stars and Beyond', blurb: 'The Sun, stars and galaxies', goal: '🌟' },
  { id: 'canada', emoji: '🍁', title: 'Canada in Space', blurb: 'Canadarm, astronauts and Canadian firsts', goal: '🍁' },
  { id: 'sim', emoji: '🧪', title: 'Flight School', blurb: 'Rocket science you can try in the simulator', goal: '🏁' },
  { id: 'mix', emoji: '🎲', title: 'Mix-Up', blurb: 'A bit of everything', goal: '🌌' },
];

/** Questions in a round. */
export const ROUND = 8;

/** How many questions of each level (1, 2, 3) a round draws. */
export const LEVEL_MIX: Record<Level, [number, number, number]> = {
  easy: [6, 2, 0],
  medium: [3, 4, 1],
  hard: [0, 4, 4],
};

/** Wrong answers shown beside the right one. */
export const wrongCount = (level: Level) => (level === 'easy' ? 2 : 3);

/** Right answers needed for one, two and three stars. */
export const STAR_MARKS = [5, 7, 8];
export const starsFor = (right: number) => STAR_MARKS.filter((m) => right >= m).length;

/** A question's name in the save. Changing a question's wording makes it a new question. */
export const questionId = (q: Question) => `${q.topic}:${q.q}`;

export type Rnd = () => number;

export function shuffle<T>(list: readonly T[], rnd: Rnd = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** A question as asked: its answers in a shuffled order. */
export interface Asked {
  question: Question;
  choices: string[];
}

/**
 * Draw a round. Questions not yet answered right come first, so rounds stay fresh until the
 * topic is learned; the round runs from the easier questions to the harder ones.
 */
export function pickRound(trip: TripId, level: Level, mastered: ReadonlySet<string>, rnd: Rnd = Math.random, all: Question[] = QUESTIONS): Asked[] {
  const pool = trip === 'mix' ? all : all.filter((q) => q.topic === trip);
  const picked = LEVEL_MIX[level].flatMap((n, k) => {
    const tier = shuffle(pool.filter((q) => q.level === k + 1), rnd);
    return [...tier.filter((q) => !mastered.has(questionId(q))), ...tier.filter((q) => mastered.has(questionId(q)))].slice(0, n);
  });
  return picked.map((question) => ({
    question,
    choices: shuffle([question.right, ...question.wrong.slice(0, wrongCount(level))], rnd),
  }));
}

// ---------- what is saved ----------

export interface QuizSave {
  /** Best stars per trip at each level. */
  levels: Record<Level, Record<string, number>>;
  /** Right answers in a row, right now. It carries on from one round to the next. */
  streak: number;
  bestStreak: number;
  /** Questions answered right at least once. */
  mastered: string[];
  /** Rounds played to the end. */
  rounds: number;
  /** Read questions aloud. */
  voice: boolean;
  /** A grown-up opened every prize rocket and bonus mission, so a hard question never blocks play. */
  unlockAll: boolean;
}

export const emptyQuiz = (): QuizSave => ({ levels: { easy: {}, medium: {}, hard: {} }, streak: 0, bestStreak: 0, mastered: [], rounds: 0, voice: true, unlockAll: false });

const KEY = 'spaceq-quiz';
const starMap = (x: unknown): Record<string, number> => (typeof x === 'object' && x ? (x as Record<string, number>) : {});
const count = (x: unknown) => (typeof x === 'number' && x > 0 ? Math.floor(x) : 0);

export function loadQuiz(): QuizSave {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return {
      levels: { easy: starMap(p.levels?.easy), medium: starMap(p.levels?.medium), hard: starMap(p.levels?.hard) },
      streak: count(p.streak),
      bestStreak: count(p.bestStreak),
      mastered: Array.isArray(p.mastered) ? p.mastered.filter((x: unknown) => typeof x === 'string') : [],
      rounds: count(p.rounds),
      voice: p.voice !== false,
      unlockAll: p.unlockAll === true,
    };
  } catch {
    return emptyQuiz();
  }
}

export function saveQuiz(s: QuizSave) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable: the quiz progress lasts for this visit */
  }
}

/** Best stars on a trip at any level. */
export const bestStars = (s: QuizSave, trip: TripId) => Math.max(0, ...(['easy', 'medium', 'hard'] as Level[]).map((l) => s.levels[l][trip] ?? 0));

/** Quiz stars: the best on each trip, added up (three per trip). */
export const quizStars = (s: QuizSave) => TRIPS.reduce((n, t) => n + bestStars(s, t.id), 0);

/** One answer: the streak grows or resets, and a right answer is remembered. */
export function answered(s: QuizSave, q: Question, right: boolean): QuizSave {
  if (!right) return { ...s, streak: 0 };
  const streak = s.streak + 1;
  const id = questionId(q);
  return { ...s, streak, bestStreak: Math.max(s.bestStreak, streak), mastered: s.mastered.includes(id) ? s.mastered : [...s.mastered, id] };
}

/** The end of a round: keep the best stars for the trip at this level. */
export function finished(s: QuizSave, trip: TripId, level: Level, right: number): QuizSave {
  const stars = Math.max(starsFor(right), s.levels[level][trip] ?? 0);
  return { ...s, rounds: s.rounds + 1, levels: { ...s.levels, [level]: { ...s.levels[level], [trip]: stars } } };
}
