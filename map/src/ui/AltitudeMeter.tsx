import { MAIN_STAGES } from '../hooks/useProgress';

// A vertical meter: 0 m at the bottom, 8,000 m (the summit) at the top.
export function AltitudeMeter({ altitude }: { altitude: number }) {
  const pct = (altitude / 8000) * 100;
  return (
    <div className="altimeter" aria-label={`Altitude ${altitude} metres of 8000`}>
      <span className="alt-value">{altitude.toLocaleString()} m</span>
      <div className="alt-track">
        <div className="alt-fill" style={{ height: `${pct}%` }} />
        {MAIN_STAGES.map((s) => (
          <span
            key={s.id}
            className="alt-tick"
            style={{ bottom: `${(s.altitude / 8000) * 100}%` }}
            title={`${s.num} ${s.camp}`}
          >
            {s.num}
          </span>
        ))}
      </div>
      <span className="alt-caption">altitude</span>
    </div>
  );
}
