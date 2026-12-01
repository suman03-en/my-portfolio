"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import { Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

interface CodeBlockProps extends ComponentPropsWithoutRef<"pre"> {
  "data-language"?: string;
  "data-theme"?: string;
}

/**
 * Custom MDX <pre> wrapper displaying language metadata and a one-click
 * Copy Code button with accessible live-region feedback.
 */
export function CodeBlock({
  children,
  className,
  "data-language": language,
  ...props
}: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement | null>(null);
  const { copyState, statusMessage, copy } = useCopyToClipboard();

  async function handleCopy() {
    const codeText = (
      preRef.current?.innerText ??
      preRef.current?.textContent ??
      ""
    ).trim();

    await copy(codeText, {
      successMessage: "Copied code to clipboard.",
      errorMessage: "Copy failed.",
    });
  }

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-white/[0.08] bg-[#111113]">
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-2">
        <span className="font-mono text-xs text-zinc-400">
          {language ?? "code"}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            data-copied={copyState === "copied" ? "" : undefined}
            data-failed={copyState === "error" ? "" : undefined}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#09090b] px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white data-[copied]:border-emerald-500/40 data-[copied]:text-emerald-300 data-[failed]:border-rose-500/40 data-[failed]:text-rose-300"
          >
            {copyState === "copied" ? (
              <>
                <Check
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-emerald-400"
                />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy aria-hidden="true" className="h-3.5 w-3.5 text-zinc-400" />
                <span>Copy code</span>
              </>
            )}
          </button>

          <span
            role="status"
            aria-live="polite"
            className={
              copyState === "error" ? "font-mono text-xs text-rose-300" : "sr-only"
            }
          >
            {statusMessage}
          </span>
        </div>
      </div>

      <pre
        ref={preRef}
        tabIndex={0}
        {...props}
        className={`overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-zinc-100 ${className ?? ""}`}
      >
        {children}
      </pre>
    </div>
  );
}
