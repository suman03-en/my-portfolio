"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import { Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

interface CodeBlockProps extends ComponentPropsWithoutRef<"pre"> {
  "data-language"?: string;
  "data-theme"?: string;
}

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
    <div className="my-6 overflow-hidden rounded-xl border border-[#161614]/20 bg-[#1C1B18] shadow-sm [color-scheme:only_dark]">
      <div className="flex items-center justify-between border-b border-white/[0.1] bg-[#24231F] px-4 py-2">
        <span className="font-mono text-xs text-[#C8C5BC]">
          {language ?? "code"}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            data-copied={copyState === "copied" ? "" : undefined}
            data-failed={copyState === "error" ? "" : undefined}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-white/[0.14] bg-[#161614] px-2.5 py-1 font-mono text-xs text-[#E8E4DB] transition-colors hover:border-white/30 hover:text-white data-[copied]:border-emerald-400/50 data-[copied]:text-emerald-300 data-[failed]:border-rose-400/50 data-[failed]:text-rose-300 sm:min-h-8"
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
                <Copy aria-hidden="true" className="h-3.5 w-3.5 text-[#A5A196]" />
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
        className={`overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-[#F5F2EB] ${className ?? ""}`}
      >
        {children}
      </pre>
    </div>
  );
}
