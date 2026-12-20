import type { CSSProperties } from "react";

const particles = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  left: 15 + ((index * 37) % 70),
  size: 2 + (index % 4),
  delay: (index % 12) * 0.12,
  duration: 2.5 + (index % 4) * 0.2,
  drift: ((index * 47) % 160) - 80,
}));

export default function Celebration() {
  return (
    <div className="celebration-particles" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="celebration-particle"
          style={
            {
              left: `${particle.left}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              "--drift": `${particle.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
