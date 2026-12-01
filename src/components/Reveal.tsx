import type { CSSProperties, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Subtle entrance reveal container.
 * Motion is opted into strictly under `@media (prefers-reduced-motion: no-preference)`
 * in globals.css so content always remains visible and static when motion is reduced.
 */
export function Reveal({ children, className = "", delayMs }: RevealProps) {
  const style: CSSProperties | undefined =
    typeof delayMs === "number" && delayMs > 0
      ? { animationDelay: `${delayMs}ms` }
      : undefined;

  return (
    <div className={`animate-fade-up ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
