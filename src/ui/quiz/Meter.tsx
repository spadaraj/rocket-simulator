/** A little progress bar: "3 of 5". */
export function Meter({ have, goal }: { have: number; goal: number }) {
  const n = Math.min(have, goal);
  return (
    <span className="qz-meter" role="img" aria-label={`${n} of ${goal}`}>
      <span className="qz-meter-bar">
        <span style={{ width: `${(100 * n) / goal}%` }} />
      </span>
      {n} of {goal}
    </span>
  );
}
