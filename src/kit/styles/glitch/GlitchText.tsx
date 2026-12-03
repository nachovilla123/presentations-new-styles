import type { CSSProperties } from 'react';

interface GlitchTextProps {
  children: string;
  style?: CSSProperties;
}

/** Text split into white / red / cyan layers whose slices jitter. Use on a near-black background. */
export function GlitchText({ children, style }: GlitchTextProps) {
  return (
    <div className="glitch-stack" style={style}>
      <span>{children}</span>
      <span className="gl-r" aria-hidden>
        {children}
      </span>
      <span className="gl-c" aria-hidden>
        {children}
      </span>
    </div>
  );
}
