import type { CSSProperties } from 'react';

interface ChromeTextProps {
  children: string;
  style?: CSSProperties;
}

/** Metallic gradient text with a sweeping highlight. Needs a plain string and a light-ish background. */
export function ChromeText({ children, style }: ChromeTextProps) {
  return (
    <span className="chrome-text" data-text={children} style={style}>
      {children}
    </span>
  );
}
