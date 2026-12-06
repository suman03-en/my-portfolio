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
    <div className="space-y-3 text-center md:text-left">
      <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto max-w-xs text-xs leading-relaxed text-zinc-500 md:mx-0">
          {description}
        </p>
      ) : null}
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
