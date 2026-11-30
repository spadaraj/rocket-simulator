// Space Quiz screens: the hub (pick a quiz, see the prize shelf), a round of questions with
// the quiz rocket climbing for every right answer, and the result card with any prizes won.

import { useEffect, useMemo, useState } from 'react';
import { catalog, presets, prizeRockets } from '../../data/catalog';
import { LEVELS, type Level } from '../../missions/level';
import { buildVehicle } from '../../physics/vehicle';
import type { Mission } from '../../missions/types';
import { PRIZES, newlyWon, unlocked, won, type Prize } from '../../quiz/prizes';
import { missionsFor } from '../../quiz/unlocks';
import { ROUND, STAR_MARKS, TRIPS, answered, finished, pickRound, quizStars, starsFor, type QuizSave, type Trip } from '../../quiz/quiz';
import { Did, Roscoe, Scientist } from '../mission/Characters';
import { Stars } from '../mission/MissionScreens';
import { RocketThumb } from '../RocketThumb';
import { Meter } from './Meter';
import { chime, fanfare, oops } from '../sound';
import { canSpeak, speak } from '../speech';

const CHEERS = ['Yes!', 'Correct!', 'Nailed it!', 'You got it!', 'Spot on!'];

const hush = () => {
  if (canSpeak) window.speechSynthesis.cancel();
};

function useVehicles() {
  return useMemo(() => Object.fromEntries([presets[0], ...prizeRockets].map((r) => [r.id, buildVehicle(r, catalog)])), []);
}

interface Props {
  save: QuizSave;
  /** Keep the new save (the app stores it on the device). */
  onSave: (s: QuizSave) => void;
  level: Level;
  onHome: () => void;
  /** Open a prize rocket in the Sandbox. */
  onFly: (rocketId: string) => void;
  /** Start a bonus mission. */
  onMission: (m: Mission) => void;
}

interface Result {
  trip: Trip;
  right: number;
  prizes: Prize[];
}

export function Quiz({ save, onSave, level, onHome, onFly, onMission }: Props) {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  // A new number starts a new round of the same quiz.
  const [roundN, setRoundN] = useState(0);
  useEffect(() => hush, []);

  if (result)
    return (
      <ResultCard
        result={result}
        save={save}
        level={level}
        onAgain={() => (setResult(null), setRoundN((n) => n + 1))}
        onHub={() => (setResult(null), setTrip(null))}
        onFly={onFly}
        onMission={onMission}
      />
    );
  if (trip)
    return (
      <Round
        key={roundN}
        trip={trip}
        save={save}
        onSave={onSave}
        level={level}
        onQuit={() => (hush(), setTrip(null))}
        onDone={(right, prizes) => setResult({ trip, right, prizes })}
      />
    );
  return <Hub save={save} onSave={onSave} level={level} onHome={onHome} onPlay={setTrip} onFly={onFly} onMission={onMission} />;
}

// ---------- the hub ----------

function Hub({
  save,
  onSave,
  level,
  onHome,
  onPlay,
  onFly,
  onMission,
}: {
  save: QuizSave;
  onSave: (s: QuizSave) => void;
  level: Level;
  onHome: () => void;
  onPlay: (t: Trip) => void;
  onFly: (id: string) => void;
  onMission: (m: Mission) => void;
}) {
  const [asking, setAsking] = useState(false);
  const lv = LEVELS.find((l) => l.id === level)!;
  const vehicles = useVehicles();
  // A prize card is a rocket, or a badge that opens a bonus mission. The other badges fold away.
  const prizes = PRIZES.filter((p) => p.kind === 'rocket' || missionsFor(p.id).length > 0);
  const badges = PRIZES.filter((p) => p.kind === 'badge' && !missionsFor(p.id).length);
  return (
    <div className="sq-screen qz-hub">
      <div className="sq-map-head">
        <button className="sq-small" onClick={onHome}>
          ← Home
        </button>
        <Scientist size={90} mood="chart" />
        <h2>🧠 Space Quiz</h2>
        <span className="sq-cadet">
          {quizStars(save)} ★ · 🔥 best: {save.bestStreak} in a row · {lv.emoji} {lv.label}
        </span>
      </div>
      <p className="qz-intro">
        Pick a quiz. Every right answer fires the engines and the rocket climbs. Stars and streaks win <b>new rockets and missions</b>!
        {save.streak >= 2 && <b className="qz-streak-note"> 🔥 You are on {save.streak} in a row. Keep it going!</b>}
      </p>
      <div className="sq-tiles">
        {TRIPS.map((t) => (
          <button key={t.id} className={`sq-tile ${(save.levels[level][t.id] ?? 0) > 0 ? 'done' : ''}`} onClick={() => onPlay(t)}>
            <span className="sq-patch">{t.emoji}</span>
            <b>{t.title}</b>
            <span className="sq-kind">{t.blurb}</span>
            <Stars n={save.levels[level][t.id] ?? 0} />
          </button>
        ))}
      </div>

      <section className="qz-shelf" aria-label="Prize shelf">
        <h3>🎁 Prizes</h3>
        <div className="qz-rockets">
          {prizes.map((p) => {
            const got = unlocked(save, p);
            const ms = missionsFor(p.id);
            return (
              <div key={p.id} className={`qz-prize ${got ? 'won' : 'locked'}`}>
                <span className="qz-prize-art">
                  {p.rocketId ? <RocketThumb vehicle={vehicles[p.rocketId]} height={120} /> : <span className="qz-badge-emoji">{got ? p.emoji : '❔'}</span>}
                  {!got && p.rocketId && <span className="qz-lock">🔒</span>}
                </span>
                <div>
                  <b>{p.rocketId ? p.title : `${p.title} badge`}</b>
                  <span>
                    {p.how}
                    {ms.length > 0 && ` to open the ${ms.map((m) => m.title).join(', ')} mission`}
                  </span>
                  {got ? (
                    <span className="qz-prize-do">
                      {ms.map((m) => (
                        <button key={m.id} className="sq-small" onClick={() => onMission(m)}>
                          🎯 {m.title}
                        </button>
                      ))}
                      {p.rocketId && (
                        <button className="sq-small" onClick={() => onFly(p.rocketId!)}>
                          🚀 Sandbox
                        </button>
                      )}
                    </span>
                  ) : (
                    <Meter have={p.have(save)} goal={p.goal} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <details className="qz-badge-box">
          <summary>
            🏅 Badges: {badges.filter((p) => won(save, p)).length} of {badges.length}
          </summary>
          <ul className="qz-badges">
            {badges.map((p) => {
              const got = won(save, p);
              return (
                <li key={p.id} className={got ? 'won' : 'locked'}>
                  <span className="qz-badge-emoji">{got ? p.emoji : '❔'}</span>
                  <b>{p.title}</b>
                  <small>{got ? 'Won!' : `${p.how} (${Math.min(p.have(save), p.goal)} of ${p.goal})`}</small>
                </li>
              );
            })}
          </ul>
        </details>
      </section>
      <div className="qz-grownup">
        {save.unlockAll ? (
          <span>
            🔓 A grown-up unlocked every prize.{' '}
            <button className="qz-link" onClick={() => onSave({ ...save, unlockAll: false })}>
              Undo
            </button>
          </span>
        ) : asking ? (
          <span>
            Unlock every rocket and bonus mission now?{' '}
            <button className="qz-link" onClick={() => (onSave({ ...save, unlockAll: true }), setAsking(false))}>
              Yes, unlock all
            </button>{' '}
            <button className="qz-link" onClick={() => setAsking(false)}>
              Cancel
            </button>
          </span>
        ) : (
          <button className="qz-link" onClick={() => setAsking(true)}>
            For grown-ups: unlock all prizes
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- a round ----------

interface RoundProps {
  trip: Trip;
  save: QuizSave;
  onSave: (s: QuizSave) => void;
  level: Level;
  onQuit: () => void;
  onDone: (right: number, prizes: Prize[]) => void;
}

function Round({ trip, save, onSave, level, onQuit, onDone }: RoundProps) {
  // The questions are drawn once, when the round starts.
  const [asked] = useState(() => pickRound(trip.id, level, new Set(save.mastered)));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  /** How each question so far went. */
  const [marks, setMarks] = useState<boolean[]>([]);
  const [prizes, setPrizes] = useState<Prize[]>([]);
  const [fresh, setFresh] = useState<Prize[]>([]);
  const vehicles = useVehicles();

  const { question: q, choices } = asked[i];
  const right = marks.filter(Boolean).length;
  const isRight = picked === q.right;
  const last = i === asked.length - 1;
  const ask = `${q.q} ${choices.slice(0, -1).join(', ')}, or ${choices[choices.length - 1]}?`;

  useEffect(() => {
    if (save.voice) speak(ask);
    // Read each question once, when it comes up.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  const pick = (choice: string) => {
    if (picked) return;
    const ok = choice === q.right;
    const next = answered(save, q, ok);
    const just = newlyWon(save, next);
    setPicked(choice);
    setMarks([...marks, ok]);
    setFresh(just);
    setPrizes([...prizes, ...just]);
    onSave(next);
    if (just.length) fanfare();
    else if (ok) chime();
    else oops();
    if (save.voice) speak(`${ok ? CHEERS[i % CHEERS.length] : `The answer is: ${q.right}.`} ${q.fact}${q.tryIt ? ` Try it: ${q.tryIt}` : ''}`);
  };

  const next = () => {
    hush();
    if (!last) {
      setPicked(null);
      setFresh([]);
      setI(i + 1);
      return;
    }
    const done = finished(save, trip.id, level, right);
    const just = newlyWon(save, done);
    onSave(done);
    onDone(right, [...prizes, ...just]);
  };

  const toggleVoice = () => {
    if (save.voice) hush();
    else speak(ask);
    onSave({ ...save, voice: !save.voice });
  };

  return (
    <div className="sq-screen qz-round">
      <div className="qz-top">
        <button className="sq-small" onClick={onQuit}>
          ✕ Stop
        </button>
        <b className="qz-trip">
          {trip.emoji} {trip.title}
        </b>
        <span className="qz-pips" role="img" aria-label={`Question ${i + 1} of ${asked.length}, ${right} right so far`}>
          {asked.map((_, k) => (
            <span key={k} className={k < marks.length ? (marks[k] ? 'right' : 'wrong') : k === i ? 'now' : ''} />
          ))}
        </span>
        <span className={`qz-streak ${save.streak >= 3 ? 'hot' : ''}`} title="Right answers in a row">
          🔥 {save.streak}
        </span>
        {canSpeak && (
          <button className="sq-small" onClick={toggleVoice} aria-pressed={save.voice} title="Read the questions aloud">
            {save.voice ? '🔊' : '🔇'}
          </button>
        )}
      </div>

      <div className="qz-body">
        <div className="qz-sky" aria-hidden="true">
          <span className="qz-goal">{trip.goal}</span>
          <div className="qz-track">
          {STAR_MARKS.map((m, k) => (
            <span key={m} className={`qz-mark ${right >= m ? 'on' : ''}`} style={{ bottom: `${(100 * m) / ROUND}%` }}>
              {'★'.repeat(k + 1)}
            </span>
          ))}
          <span
            key={picked ? `${i}-${isRight}` : 'wait'}
            className={`qz-rocket ${picked ? (isRight ? 'boost' : 'shake') : ''}`}
            style={{ bottom: `${(100 * right) / ROUND}%` }}
          >
            <RocketThumb vehicle={vehicles[presets[0].id]} height={128} />
            <span className="qz-flame" />
          </span>
          </div>
        </div>

        <div className="qz-card">
          <div className="qz-ask">
            <Did size={72} />
            <div className="sq-bubble">
              <small>
                Question {i + 1} of {asked.length}
              </small>
              <p>{q.q}</p>
            </div>
          </div>
          <div className={`qz-choices n${choices.length}`}>
            {choices.map((c) => (
              <button
                key={c}
                className={`qz-choice ${picked ? (c === q.right ? 'right' : c === picked ? 'wrong' : 'dim') : ''}`}
                onClick={() => pick(c)}
                disabled={!!picked}
              >
                {picked && c === q.right && <span aria-hidden="true">✅ </span>}
                {picked && c === picked && c !== q.right && <span aria-hidden="true">❌ </span>}
                {c}
              </button>
            ))}
          </div>
          {picked && (
            <div className={`qz-after ${isRight ? 'right' : 'wrong'}`} role="status">
              <Scientist size={64} />
              <div>
                <b>{isRight ? `${CHEERS[i % CHEERS.length]} The rocket climbs! 🚀` : `Not this time. It’s: ${q.right}`}</b>
                <p>💡 {q.fact}</p>
                {q.tryIt && <p className="qz-try">🛠️ <b>Try it:</b> {q.tryIt}</p>}
                {fresh.map((p) => (
                  <p key={p.id} className="qz-won-line">
                    🎁 You won {p.kind === 'rocket' ? `a new rocket: the ${p.title}` : `a badge: ${p.emoji} ${p.title}`}!
                    {missionsFor(p.id).length > 0 && ` And a new mission: ${missionsFor(p.id).map((m) => m.title).join(', ')}.`}
                  </p>
                ))}
              </div>
              <button className="sq-big primary" onClick={next}>
                {last ? 'Finish 🏁' : 'Next →'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- the result ----------

const HEADLINES = ['Good try! Fly again?', 'You made it to space!', 'Great flight!', 'Perfect flight!'];

interface ResultProps {
  result: Result;
  save: QuizSave;
  level: Level;
  onAgain: () => void;
  onHub: () => void;
  onFly: (rocketId: string) => void;
  onMission: (m: Mission) => void;
}

function ResultCard({ result, save, level, onAgain, onHub, onFly, onMission }: ResultProps) {
  const { trip, right, prizes } = result;
  const stars = starsFor(right);
  const best = save.levels[level][trip.id] ?? 0;
  const vehicles = useVehicles();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setShown((n) => (n >= stars ? (clearInterval(id), n) : n + 1)), 450);
    return () => clearInterval(id);
  }, [stars]);
  // What to aim for next: the nearest rocket not won yet.
  const nextUp = PRIZES.filter((p) => p.kind === 'rocket' && !won(save, p)).sort((a, b) => (b.have(save) / b.goal) - (a.have(save) / a.goal))[0];
  const text = `${HEADLINES[stars]} You got ${right} out of ${ROUND}.${prizes.length ? ` You won ${prizes.map((p) => p.title).join(' and ')}!` : ''}`;
  useEffect(() => {
    if (save.voice) speak(text);
    // Once, when the card appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="sq-screen qz-result">
      <div className="sq-card">
        <div className="sq-talk">
          <Roscoe size={120} mood={stars ? 'wow' : 'oops'} />
          <div>
            <div className="sq-kind">
              {trip.emoji} {trip.title}
            </div>
            <h2>{HEADLINES[stars]}</h2>
            <Stars n={shown} big />
            <div className="qz-score">
              <b>
                {right} of {ROUND}
              </b>{' '}
              right{best > stars && <> · your best: {best} ★</>}
              {save.streak >= 2 && <> · 🔥 {save.streak} in a row</>}
            </div>
          </div>
        </div>
        {stars < 3 && (
          <p className="qz-need">
            {stars === 0 ? `Get ${STAR_MARKS[0]} right for your first star.` : `Get ${STAR_MARKS[stars]} right for ${stars + 1} stars.`}
          </p>
        )}
        {prizes.map((p) => (
          <div key={p.id} className="qz-prize won big">
            <span className="qz-prize-art">{p.rocketId ? <RocketThumb vehicle={vehicles[p.rocketId]} height={130} /> : <span className="qz-badge-emoji">{p.emoji}</span>}</span>
            <div>
              <small>🎁 You won {p.kind === 'rocket' ? 'a new rocket' : 'a badge'}!</small>
              <b>{p.title}</b>
              <span>{p.how}: done!</span>
              {missionsFor(p.id).map((m) => (
                <button key={m.id} className="sq-big primary" onClick={() => onMission(m)}>
                  🎯 Fly the {m.title} mission
                </button>
              ))}
              {p.rocketId && (
                <button className={missionsFor(p.id).length ? 'sq-small' : 'sq-big primary'} onClick={() => onFly(p.rocketId!)}>
                  🚀 {missionsFor(p.id).length ? 'Try it in the Sandbox' : 'Fly it in the Sandbox'}
                </button>
              )}
            </div>
          </div>
        ))}
        {nextUp && (
          <div className="qz-next-prize">
            <span>
              🔒 Next rocket: <b>{nextUp.title}</b>. {nextUp.how}.
            </span>
            <Meter have={nextUp.have(save)} goal={nextUp.goal} />
          </div>
        )}
        <div className="sq-actions">
          <button className="sq-small" onClick={onHub}>
            🧠 All quizzes
          </button>
          <button className="sq-big primary" onClick={onAgain}>
            ↺ Play again
          </button>
        </div>
      </div>
    </div>
  );
}
