import { useCallback, useEffect, useMemo, useState } from 'react';
import { STAGES, allItemIds, type Stage } from '../data/stages';

// The ticked boxes are "state". When they change, React redraws
// everything that uses them: flags, hiker, altitude meter.
//
// Today they are saved in localStorage (this browser only).
// Later this hook could load and save them through an API instead,
// and no other file would need to change.

const KEY = 'climb-progress';

function load(): Set<string> {
  try {
    const raw = localStorage.getItem(KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set(); // private window, blocked storage, bad JSON...
  }
}

function save(done: Set<string>) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...done]));
  } catch {
    // Not saved, but the page still works.
  }
}

export const MAIN_STAGES = STAGES.filter((s) => !s.optional);

export function useProgress() {
  const [done, setDone] = useState<Set<string>>(load);

  useEffect(() => save(done), [done]);

  const toggle = useCallback((id: string) => {
    setDone((prev) => {
      const next = new Set(prev); // never change state in place: make a copy
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const reset = useCallback(() => setDone(new Set()), []);

  const stagePct = useCallback(
    (stage: Stage) => {
      const ids = allItemIds(stage);
      return ids.filter((id) => done.has(id)).length / ids.length;
    },
    [done],
  );

  // "useMemo" = only recalculate when `done` changes
  const summary = useMemo(() => {
    const pcts = MAIN_STAGES.map(stagePct);
    // The hiker stands at the first camp that is not finished yet.
    const firstOpen = pcts.findIndex((p) => p < 1);
    const allDone = firstOpen === -1;
    const current = allDone ? MAIN_STAGES.length - 1 : firstOpen;
    const overall = pcts.reduce((a, b) => a + b, 0) / pcts.length;
    return { current, allDone, overall, altitude: Math.round(overall * 8000) };
  }, [stagePct]);

  return { done, toggle, reset, stagePct, ...summary };
}

export type Progress = ReturnType<typeof useProgress>;
