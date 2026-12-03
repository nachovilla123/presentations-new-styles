interface StarfieldProps {
  count?: number;
  /** Stars only appear in the top part of the container (percentage). */
  heightPercent?: number;
}

/** Twinkling stars scattered in a deterministic pattern (stable between renders). */
export function Starfield({ count = 36, heightPercent = 52 }: StarfieldProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} aria-hidden>
      {Array.from({ length: count }, (_, index) => (
        <i
          key={index}
          style={{
            position: 'absolute',
            left: `${(index * 37) % 100}%`,
            top: `${((index * 23) % 100) * (heightPercent / 100)}%`,
            width: 1 + (index % 3),
            height: 1 + (index % 3),
            borderRadius: '50%',
            background: '#fff',
            animation: `twinkle 3s ease-in-out ${(index % 7) * 0.4}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
