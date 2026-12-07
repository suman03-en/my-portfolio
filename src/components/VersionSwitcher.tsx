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
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4A4943]">
          Versions
        </span>
        {SITE_VERSIONS.map((version) => {
          const isCurrent = version.id === currentVersion;
          return (
            <a
              key={version.id}
              href={version.url}
              aria-current={isCurrent ? "page" : undefined}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors duration-200 ${
                isCurrent
                  ? "border-[#1B4332] bg-[#1B4332] text-[#F7F5F0]"
                  : "border-[#161614]/15 bg-[#FAF8F4] text-[#4A4943] hover:border-[#1B4332]/45 hover:text-[#1B4332]"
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
      className="flex shrink-0 items-center gap-1 rounded-full border border-[#161614]/12 bg-[#EFECE5]/80 p-1 font-mono text-xs"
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
            className={`inline-flex min-h-9 items-center rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-200 ${
              isCurrent
                ? "bg-[#1B4332] text-[#F7F5F0]"
                : "text-[#4A4943] hover:text-[#161614]"
            }`}
          >
            {version.label}
          </a>
        );
      })}
    </div>
  );
}
