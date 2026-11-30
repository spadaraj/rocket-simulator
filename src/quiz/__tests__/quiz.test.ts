// The Space Quiz: a well-formed question bank, rounds that can always be drawn, scoring,
// and prizes that are won exactly when they should be (and whose rockets really fly).

import { describe, expect, it } from 'vitest';
import { catalog, presets, prizeRockets } from '../../data/catalog';
import { MISSIONS } from '../../missions/missions';
import { upNext } from '../../missions/progress';
import { setMission, setPayloadSlot } from '../../physics/edit';
import { flyMission } from '../../physics/mission';
import { PRIZES, newlyWon, unlocked, won, wonRocketIds } from '../prizes';
import { isBonus, missionLabel, missionLock, nextOpenMission, prizeFor } from '../unlocks';
import sources from '../sources.json';
import { QUESTIONS, type Question } from '../questions';
import { LEVEL_MIX, ROUND, TRIPS, answered, emptyQuiz, finished, pickRound, questionId, quizStars, starsFor, wrongCount, type QuizSave } from '../quiz';

const LEVELS = ['easy', 'medium', 'hard'] as const;

/** A repeatable random number source. */
function seeded(seed: number) {
  let s = seed;
  return () => ((s = (s * 1664525 + 1013904223) % 2 ** 32) / 2 ** 32);
}

describe('question bank', () => {
  it('every question is complete, with four different answers', () => {
    for (const q of QUESTIONS) {
      expect(q.q.length, q.q).toBeGreaterThan(10);
      expect(q.fact.length, q.q).toBeGreaterThan(20);
      const answers = [q.right, ...q.wrong].map((a) => a.trim().toLowerCase());
      expect(new Set(answers).size, q.q).toBe(4);
      for (const a of answers) expect(a.length, q.q).toBeGreaterThan(0);
    }
  });

  it('every question names the page it was checked against', () => {
    for (const q of QUESTIONS) {
      expect(q.source?.url, q.q).toMatch(/^https:\/\/[^/]+\/.+/);
      expect(q.source.title.length, q.q).toBeGreaterThan(3);
    }
  });

  it('every source belongs to a question (the wording was not changed without re-checking)', () => {
    const asked = new Set(QUESTIONS.map((q) => q.q));
    for (const q of Object.keys(sources)) expect(asked.has(q), q).toBe(true);
  });

  it('Flight School questions have a Try it line that names real missions', () => {
    const titles = new Set(MISSIONS.map((m) => m.title));
    const school = QUESTIONS.filter((q) => q.topic === 'sim');
    expect(school.length).toBeGreaterThanOrEqual(20);
    for (const q of school) {
      expect(q.tryIt, q.q).toBeTruthy();
      for (const m of q.tryIt!.matchAll(/Mission '([^']+)'/g)) expect(titles.has(m[1]), `${m[1]} in: ${q.q}`).toBe(true);
    }
  });

  it('no question is asked twice', () => {
    expect(new Set(QUESTIONS.map(questionId)).size).toBe(QUESTIONS.length);
  });

  it('every topic has enough questions at each level for any round on any difficulty', () => {
    const need = [0, 1, 2].map((k) => Math.max(...LEVELS.map((l) => LEVEL_MIX[l][k])));
    for (const t of TRIPS.filter((t) => t.id !== 'mix')) {
      const mine = QUESTIONS.filter((q) => q.topic === t.id);
      const have = [1, 2, 3].map((l) => mine.filter((q) => q.level === l).length);
      have.forEach((n, k) => expect(n, `${t.id} level ${k + 1}`).toBeGreaterThanOrEqual(need[k]));
    }
  });

  it('every level mix adds up to a round', () => {
    for (const l of LEVELS) expect(LEVEL_MIX[l].reduce((a, b) => a + b)).toBe(ROUND);
  });
});

describe('rounds', () => {
  it('draws a full round of different questions for every trip and level', () => {
    for (const t of TRIPS)
      for (const l of LEVELS) {
        const round = pickRound(t.id, l, new Set(), seeded(7));
        expect(round.length, `${t.id} ${l}`).toBe(ROUND);
        expect(new Set(round.map((a) => a.question.q)).size).toBe(ROUND);
        for (const a of round) {
          if (t.id !== 'mix') expect(a.question.topic).toBe(t.id);
          expect(a.choices.length).toBe(1 + wrongCount(l));
          expect(a.choices.filter((c) => c === a.question.right).length).toBe(1);
        }
        expect([1, 2, 3].map((lv) => round.filter((a) => a.question.level === lv).length)).toEqual(LEVEL_MIX[l]);
      }
  });

  it('asks questions not yet answered right before ones already known', () => {
    const level1 = QUESTIONS.filter((q) => q.topic === 'moon' && q.level === 1);
    const known = new Set(level1.slice(0, 2).map(questionId));
    for (let seed = 1; seed <= 20; seed++) {
      const asked = pickRound('moon', 'easy', known, seeded(seed)).filter((a) => a.question.level === 1);
      // Six of eight level-1 questions are asked, and six are new: none of the known two.
      expect(asked.some((a) => known.has(questionId(a.question)))).toBe(false);
    }
  });

  it('moves the right answer around', () => {
    const places = new Set<number>();
    for (let seed = 1; seed <= 30; seed++) for (const a of pickRound('planets', 'medium', new Set(), seeded(seed))) places.add(a.choices.indexOf(a.question.right));
    expect(places.size).toBe(4);
  });
});

describe('scoring', () => {
  const q = QUESTIONS[0];
  const run = (s: QuizSave, results: boolean[], from: Question[] = QUESTIONS) => results.reduce((acc, ok, k) => answered(acc, from[k], ok), s);

  it('gives stars at 5, 7 and 8 right', () => {
    expect([0, 4, 5, 6, 7, 8].map(starsFor)).toEqual([0, 0, 1, 1, 2, 3]);
  });

  it('a streak grows with right answers, resets on a wrong one, and remembers its best', () => {
    const s = run(emptyQuiz(), [true, true, true, false, true]);
    expect(s.streak).toBe(1);
    expect(s.bestStreak).toBe(3);
    expect(s.mastered.length).toBe(4);
  });

  it('remembers a question only once', () => {
    const s = answered(answered(emptyQuiz(), q, true), q, true);
    expect(s.mastered).toEqual([questionId(q)]);
  });

  it('keeps the best stars per trip and level', () => {
    let s = finished(emptyQuiz(), 'moon', 'easy', 7);
    s = finished(s, 'moon', 'easy', 5);
    s = finished(s, 'moon', 'hard', 5);
    s = finished(s, 'stars', 'medium', 8);
    expect(s.levels.easy.moon).toBe(2);
    expect(s.levels.hard.moon).toBe(1);
    expect(quizStars(s)).toBe(5);
    expect(s.rounds).toBe(4);
  });
});

describe('prizes', () => {
  const streak = (n: number) => QUESTIONS.slice(0, n).reduce((s, q) => answered(s, q, true), emptyQuiz());

  it('nothing is won at the start', () => {
    expect(PRIZES.filter((p) => won(emptyQuiz(), p))).toEqual([]);
    expect(wonRocketIds(emptyQuiz()).size).toBe(0);
  });

  it('five in a row wins the Saturn IB, ten the New Glenn', () => {
    expect([...wonRocketIds(streak(4))]).toEqual([]);
    expect([...wonRocketIds(streak(5))]).toEqual(['saturn-ib']);
    expect(newlyWon(streak(9), streak(10)).map((p) => p.id)).toEqual(['new-glenn']);
  });

  it('eight quiz stars win the Soyuz', () => {
    let s = finished(finished(emptyQuiz(), 'moon', 'easy', 8), 'stars', 'easy', 8);
    expect(wonRocketIds(s).has('soyuz')).toBe(false);
    s = finished(s, 'planets', 'easy', 7);
    expect(wonRocketIds(s).has('soyuz')).toBe(true);
  });

  it('every prize can be won, and every prize rocket has a prize', () => {
    const everything: QuizSave = {
      ...emptyQuiz(),
      bestStreak: 99,
      rounds: 99,
      mastered: QUESTIONS.map(questionId),
      levels: { easy: Object.fromEntries(TRIPS.map((t) => [t.id, 3])), medium: {}, hard: {} },
    };
    expect(PRIZES.filter((p) => !won(everything, p))).toEqual([]);
    expect([...wonRocketIds(everything)].sort()).toEqual(prizeRockets.map((r) => r.id).sort());
    expect(new Set(PRIZES.map((p) => p.id)).size).toBe(PRIZES.length);
  });

  it('prize rockets are new, and each one flies its whole mission', () => {
    const taken = new Set(presets.map((p) => p.id));
    for (const r of prizeRockets) {
      expect(taken.has(r.id), r.id).toBe(false);
      const m = flyMission(r, catalog);
      expect(m.result.failure, r.id).toBeUndefined();
      expect(m.ascent.outcome.orbit!.perigeeAltM, r.id).toBeGreaterThan(150e3);
    }
  });
});

describe('bonus missions', () => {
  const bonus = MISSIONS.filter(isBonus);
  const streak = (n: number) => QUESTIONS.slice(0, n).reduce((s, q) => answered(s, q, true), emptyQuiz());
  const stats = { usedSlow: false, chaos: true, saved: false };

  it('there are four, each unlocked by a real prize, and each prize can be won', () => {
    expect(bonus.map((m) => m.id)).toEqual(['apollo-7', 'soyuz-crew', 'heavy-lift', 'alouette-1']);
    for (const m of bonus) expect(prizeFor(m), m.id).toBeTruthy();
    const all: QuizSave = { ...emptyQuiz(), bestStreak: 99, rounds: 9, levels: { easy: Object.fromEntries(TRIPS.map((t) => [t.id, 3])), medium: {}, hard: {} } };
    for (const m of bonus) expect(missionLock(m, all).locked, m.id).toBe(false);
  });

  it('are locked at the start, and open as the quiz prizes are won', () => {
    for (const m of bonus) expect(missionLock(m, emptyQuiz()).locked, m.id).toBe(true);
    const apollo = bonus.find((m) => m.id === 'apollo-7')!;
    expect(missionLock(apollo, streak(4))).toMatchObject({ locked: true, have: 4, goal: 5 });
    expect(missionLock(apollo, streak(5)).locked).toBe(false);
    const alouette = bonus.find((m) => m.id === 'alouette-1')!;
    expect(missionLock(alouette, finished(emptyQuiz(), 'canada', 'easy', 8)).locked).toBe(false);
  });

  it('a grown-up can open everything at once, and undo it', () => {
    const open = { ...emptyQuiz(), unlockAll: true };
    for (const m of bonus) expect(missionLock(m, open).locked, m.id).toBe(false);
    for (const p of PRIZES.filter((x) => x.rocketId)) expect(unlocked(open, p)).toBe(true);
    expect(wonRocketIds(open).size).toBe(prizeRockets.length);
    expect(wonRocketIds({ ...open, unlockAll: false }).size).toBe(0);
  });

  it('are never "Up next", are labelled Bonus, and never lead on from a locked one', () => {
    const everyMainMission = Object.fromEntries(MISSIONS.filter((m) => !isBonus(m)).map((m) => [m.id, 1]));
    expect(upNext({ stars: everyMainMission, levels: { easy: {}, medium: {}, hard: {} } })).toBe(-1);
    expect(bonus.map(missionLabel)).toEqual(['Bonus', 'Bonus', 'Bonus', 'Bonus']);
    const lastMain = MISSIONS.filter((m) => !isBonus(m)).slice(-1)[0];
    expect(nextOpenMission(lastMain, emptyQuiz())).toBeUndefined();
    expect(nextOpenMission(lastMain, streak(5))?.id).toBe('apollo-7');
  });

  it('each star goal can be earned on top of the known fix', () => {
    type Spec = ReturnType<(typeof bonus)[0]['solve']>;
    const high = (km: number) => (s: Spec) => setMission(s, { targetOrbitAltitudeM: km * 1e3 });
    const same = (s: Spec) => s;
    // One flight per star: a few stars pull against each other (a higher orbit leaves less push).
    const flights: Record<string, ((s: Spec) => Spec)[]> = {
      'apollo-7': [high(260), same],
      'soyuz-crew': [high(300), same],
      'heavy-lift': [high(600), same],
      'alouette-1': [(s) => high(1100)(setPayloadSlot(s, 'fairing', 'fairing-5m')), high(1100)],
    };
    for (const m of bonus)
      m.stars.forEach((g, k) => {
        const spec = flights[m.id][k](m.solve(m.rocket()));
        const ctx = { m: flyMission(spec, catalog, { faults: m.faults }), spec, stats };
        expect(m.goal(ctx), `${m.id} goal ${JSON.stringify(ctx.m.result.failure)}`).toBe(true);
        expect(g.check(ctx), `${m.id} star ${k + 1}: ${g.text}`).toBe(true);
      });
  });
});
