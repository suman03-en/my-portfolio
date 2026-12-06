import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-b border-white/[0.06] pb-4 text-left md:flex md:flex-col md:items-start md:gap-3 md:border-b-0 md:pb-0">
      <h2 className="col-start-1 row-start-1 font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
        {title}
      </h2>
      {description ? (
        <p className="col-span-2 row-start-2 max-w-sm text-xs leading-relaxed text-zinc-500">
          {description}
        </p>
      ) : null}
      {action ? (
        <div className="col-start-2 row-start-1 justify-self-end md:pt-1">
          {action}
        </div>
      ) : null}
    </div>
  );
}
