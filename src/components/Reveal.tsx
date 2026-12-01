import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Subtle entrance reveal container.
 * Motion is opted into strictly under `@media (prefers-reduced-motion: no-preference)`
 * in globals.css so content always remains visible and static when motion is reduced.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return (
    <div className={`animate-fade-up ${className}`.trim()}>{children}</div>
  );
}
