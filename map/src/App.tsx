import {
  AnimatePresence,
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { STAGES } from './data/stages';
import { useProgress } from './hooks/useProgress';
import { useTimeOfDay, type Phase } from './hooks/useTimeOfDay';
import { Camp, Signpost, type CampState } from './scene/Camp';
import { ForestBack, ForestFront } from './scene/Forest';
import { Confetti, Hiker } from './scene/Hiker';
import { CAMPS, H, W, X_PAD, Y_PAD } from './scene/layout';
import { Mountain } from './scene/Mountain';
import { Sky } from './scene/Sky';
import { Trail } from './scene/Trail';
import { campDistances, pointAt, trailLength } from './scene/trailGeometry';
import { AltitudeMeter } from './ui/AltitudeMeter';
import { ConfirmReset } from './ui/ConfirmReset';
import { StagePanel } from './ui/StagePanel';
import { TimeBadge } from './ui/TimeBadge';

const LABEL_SIDE = ['right', 'right', 'left', 'right', 'left', 'right', 'left', 'right'] as const;

// "When to apply" signposts, placed next to their camps
const SIGNS: Record<string, { x: number; y: number }> = {
  '04-frontend': { x: 664, y: 566 },
  '06-aws': { x: 792, y: 360 },
  '07-cloud-native-sre': { x: 935, y: 205 },
};

export default function App() {
  const progress = useProgress();
  const { current } = progress;
  const [override, setOverride] = useState<Phase | null>(null);
  const time = useTimeOfDay(override);
  const [openId, setOpenId] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [confetti, setConfetti] = useState<{ key: number; x: number; y: number }[]>([]);
  const reduceMotion = useReducedMotion();

  // ----- Hiker walking -----
  const [dists] = useState(campDistances);
  const [total] = useState(trailLength);
  const walked = useMotionValue(dists[progress.current]);
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState<1 | -1>(1);
  const lastX = useRef(pointAt(walked.get()).x);

  // Turn the hiker around when the trail changes direction.
  useMotionValueEvent(walked, 'change', (d) => {
    const x = pointAt(d).x;
    const dx = x - lastX.current;
    if (Math.abs(dx) > 0.5) setFacing(dx > 0 ? 1 : -1);
    lastX.current = x;
  });

  // When the current camp changes, walk there.
  useEffect(() => {
    const to = dists[current];
    const from = walked.get();
    if (Math.abs(to - from) < 1) return;
    if (reduceMotion) {
      walked.set(to);
      return;
    }
    setWalking(true);
    const controls = animate(walked, to, {
      duration: Math.min(6, Math.max(1.4, Math.abs(to - from) / 170)),
      ease: 'easeInOut',
      onComplete: () => setWalking(false),
    });
    return () => controls.stop();
  }, [current, dists, walked, reduceMotion]);

  // ----- Confetti when a camp becomes 100% -----
  const prevPcts = useRef(STAGES.map(progress.stagePct));
  useEffect(() => {
    const pcts = STAGES.map(progress.stagePct);
    pcts.forEach((p, i) => {
      if (p === 1 && prevPcts.current[i] < 1) {
        const key = Date.now() + i;
        setConfetti((c) => [...c, { key, ...CAMPS[i] }]);
        setTimeout(() => setConfetti((c) => c.filter((k) => k.key !== key)), 1600);
      }
    });
    prevPcts.current = pcts;
  }, [progress.stagePct]);

  // ----- Esc closes things -----
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setConfirming(false);
      setOpenId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ----- On a phone the map is wider than the screen: scroll to the hiker -----
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const campX = CAMPS[progress.current].x / W;
    el.scrollLeft = campX * el.scrollWidth - el.clientWidth / 2;
    // only on first load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const campState = (pct: number): CampState => (pct >= 1 ? 'done' : pct > 0 ? 'progress' : 'todo');
  const openStage = STAGES.find((s) => s.id === openId);

  // Draw higher camps first so lower (closer) camps sit in front.
  const order = STAGES.map((s, i) => ({ s, i })).sort((a, b) => CAMPS[a.i].y - CAMPS[b.i].y);

  return (
    <div className="app" data-phase={time.phase}>
      <div className="map-scroll" ref={scrollRef}>
        <svg
          className="scene"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="A mountain map of my learning journey. Each camp is a stage."
        >
          <Sky hour={time.hour} />
          <Mountain />
          <ForestBack />
          <Trail walked={walked} total={total} />

          {STAGES.map((s) =>
            s.apply && SIGNS[s.id] ? <Signpost key={s.id} {...SIGNS[s.id]} text={s.apply} /> : null,
          )}

          {progress.allDone && (
            <g className="summit-flag" transform="translate(900 108)" aria-hidden="true">
              <line x1="0" y1="0" x2="0" y2="-60" />
              <path d="M 0 -60 L 40 -50 L 0 -38 Z" className="wave" />
            </g>
          )}

          {order.map(({ s, i }) => {
            const pct = progress.stagePct(s);
            const foggy = s.optional ? progress.current < 5 : i > progress.current + 1;
            return (
              <Camp
                key={s.id}
                stage={s}
                {...CAMPS[i]}
                pct={pct}
                state={campState(pct)}
                foggy={foggy && pct === 0}
                labelSide={LABEL_SIDE[i]}
                onOpen={() => setOpenId(s.id)}
              />
            );
          })}

          <Hiker walked={walked} facing={facing} walking={walking} />

          {confetti.map((c) => (
            <Confetti key={c.key} x={c.x} y={c.y} />
          ))}

          <ForestFront />

          {/* Colour wash + dark edges for mood */}
          <rect
            x={-X_PAD}
            y={-Y_PAD}
            width={W + 2 * X_PAD}
            height={H + 2 * Y_PAD}
            className="tint"
            pointerEvents="none"
          />
          <defs>
            <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.75">
              <stop offset="0.6" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity="0.55" />
            </radialGradient>
          </defs>
          <rect
            x={-X_PAD}
            y={-Y_PAD}
            width={W + 2 * X_PAD}
            height={H + 2 * Y_PAD}
            fill="url(#vignette)"
            pointerEvents="none"
          />
        </svg>
      </div>

      <header className="topbar">
        <div className="brand">
          <h1>The Climb</h1>
          <p>From zero to summit: my software engineering journey</p>
        </div>
        <TimeBadge
          phase={time.phase}
          realHour={time.realHour}
          override={override}
          setOverride={setOverride}
        />
      </header>

      <AltitudeMeter altitude={progress.altitude} />

      <footer className="bottombar">
        <span className="hint">
          {progress.allDone
            ? '🏔️ You reached the summit!'
            : `🥾 Now at camp ${STAGES[progress.current].num}: tap a tent to see what's next`}
        </span>
        <button className="btn ghost" onClick={() => setConfirming(true)}>
          Reset
        </button>
      </footer>

      <AnimatePresence>
        {openStage && (
          <StagePanel
            key={openStage.id}
            stage={openStage}
            progress={progress}
            onClose={() => setOpenId(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confirming && (
          <ConfirmReset
            onNo={() => setConfirming(false)}
            onYes={() => {
              progress.reset();
              setConfirming(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
