import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

interface ReplayProps {
  /** Milliseconds between replays. */
  everyMs?: number;
  children: ReactNode;
}

/** Remounts its children on a timer so one-shot animations keep playing in the catalog. */
export function Replay({ everyMs = 6000, children }: ReplayProps) {
  const [playCount, setPlayCount] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setPlayCount((current) => current + 1), everyMs);
    return () => clearInterval(timer);
  }, [everyMs]);
  return <div key={playCount} style={{ display: 'contents' }}>{children}</div>;
}

interface CenteredProps {
  children: ReactNode;
  style?: CSSProperties;
}

/** Centres a demo inside its box. */
export function Centered({ children, style }: CenteredProps) {
  return <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', ...style }}>{children}</div>;
}
