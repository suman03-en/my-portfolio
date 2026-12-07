import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  eyebrow?: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({
  title,
  eyebrow,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 gap-y-2 border-b border-[#161614]/12 pb-4 text-left">
      <div className="col-start-1 row-start-1 space-y-1">
        {eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1B4332]">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-serif text-3xl font-normal tracking-tight text-[#161614] sm:text-4xl">
          {title}
        </h2>
      </div>

      {description ? (
        <p className="col-span-2 row-start-2 max-w-[65ch] text-sm leading-relaxed text-[#4A4943]">
          {description}
        </p>
      ) : null}

      {action ? (
        <div className="col-start-2 row-start-1 justify-self-end">
          {action}
        </div>
      ) : null}
    </div>
  );
}
