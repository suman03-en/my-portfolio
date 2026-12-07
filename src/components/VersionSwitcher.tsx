import { SITE_VERSIONS, type SiteVersion } from "@/data/portfolio";

interface VersionSwitcherProps {
  currentVersion: SiteVersion["id"];
  variant?: "compact" | "detailed";
}

export function VersionSwitcher({
  currentVersion,
  variant = "compact",
}: VersionSwitcherProps) {
  if (variant === "detailed") {
    return (
      <div
        role="group"
        aria-label="Portfolio versions"
        className="flex flex-wrap items-center justify-center gap-2 sm:justify-start"
      >
        <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
          Versions
        </span>
        {SITE_VERSIONS.map((version) => {
          const isCurrent = version.id === currentVersion;
          return (
            <a
              key={version.id}
              href={version.url}
              aria-current={isCurrent ? "page" : undefined}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                isCurrent
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                  : "border-white/[0.1] bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-zinc-100"
              }`}
            >
              <span>{version.label}</span>
              <span aria-hidden="true">·</span>
              <span>{version.title}</span>
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Portfolio versions"
      className="flex shrink-0 items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1 font-mono text-xs"
    >
      {SITE_VERSIONS.map((version) => {
        const isCurrent = version.id === currentVersion;
        return (
          <a
            key={version.id}
            href={version.url}
            title={`${version.label} — ${version.title}`}
            aria-label={`${version.label} — ${version.title}`}
            aria-current={isCurrent ? "page" : undefined}
            className={`inline-flex min-h-9 items-center rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
              isCurrent
                ? "bg-emerald-500/15 text-emerald-300"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            {version.label}
          </a>
        );
      })}
    </div>
  );
}
