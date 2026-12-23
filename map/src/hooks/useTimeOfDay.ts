import { useEffect, useState } from 'react';

export type Phase = 'dawn' | 'morning' | 'day' | 'evening' | 'night';

export const PHASES: { id: Phase; label: string; icon: string; hour: number }[] = [
  { id: 'dawn', label: 'Dawn', icon: '🌅', hour: 6 },
  { id: 'morning', label: 'Morning', icon: '🌤️', hour: 9 },
  { id: 'day', label: 'Day', icon: '☀️', hour: 13 },
  { id: 'evening', label: 'Evening', icon: '🌇', hour: 17.5 },
  { id: 'night', label: 'Night', icon: '🌙', hour: 22 },
];

export function phaseOf(hour: number): Phase {
  if (hour >= 5 && hour < 7) return 'dawn';
  if (hour >= 7 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 16) return 'day';
  if (hour >= 16 && hour < 19) return 'evening';
  return 'night';
}

const nowHour = () => {
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
};

// Reads the real clock and checks it again every minute.
// `override` lets you preview another time of day.
export function useTimeOfDay(override: Phase | null) {
  const [hour, setHour] = useState(nowHour);

  useEffect(() => {
    const timer = setInterval(() => setHour(nowHour()), 60_000);
    return () => clearInterval(timer); // clean up when the component goes away
  }, []);

  const shownHour = override ? PHASES.find((p) => p.id === override)!.hour : hour;
  return { hour: shownHour, realHour: hour, phase: phaseOf(shownHour) };
}
