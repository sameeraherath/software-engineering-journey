import { useState } from 'react';
import { PHASES, type Phase } from '../hooks/useTimeOfDay';

type Props = {
  phase: Phase;
  realHour: number;
  override: Phase | null;
  setOverride: (p: Phase | null) => void;
};

const fmt = (h: number) => {
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
};

// Shows the time of day. Click it to preview other times.
export function TimeBadge({ phase, realHour, override, setOverride }: Props) {
  const [open, setOpen] = useState(false);
  const info = PHASES.find((p) => p.id === phase)!;

  return (
    <div className="time-badge">
      <button className="chip" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {info.icon} {info.label} · {override ? 'preview' : fmt(realHour)}
      </button>
      {open && (
        <div className="time-menu" role="menu">
          <button
            role="menuitemradio"
            aria-checked={override === null}
            className={override === null ? 'active' : ''}
            onClick={() => {
              setOverride(null);
              setOpen(false);
            }}
          >
            🕰️ Real time
          </button>
          {PHASES.map((p) => (
            <button
              key={p.id}
              role="menuitemradio"
              aria-checked={override === p.id}
              className={override === p.id ? 'active' : ''}
              onClick={() => {
                setOverride(p.id);
                setOpen(false);
              }}
            >
              {p.icon} {p.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
