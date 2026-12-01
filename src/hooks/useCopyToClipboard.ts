"use client";

import { useEffect, useRef, useState } from "react";

export type CopyState = "idle" | "copied" | "error";

export interface CopyMessages {
  successMessage?: string;
  errorMessage?: string;
}

export interface UseCopyToClipboardResult {
  copyState: CopyState;
  statusMessage: string;
  copy: (text: string, messages?: CopyMessages) => Promise<boolean>;
}

const RESET_DELAY_MS = 2200;

/**
 * Shared clipboard copy hook managing Async Clipboard writes,
 * timer cleanup, and NBSP-differentiated live-region announcements.
 */
export function useCopyToClipboard(
  resetDelayMs: number = RESET_DELAY_MS,
): UseCopyToClipboardResult {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastMessageRef = useRef("");

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  function announceStatus(
    nextState: Exclude<CopyState, "idle">,
    baseMessage: string,
  ) {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }

    // Append NBSP on repeated identical announcements so screen readers re-announce.
    const nextMessage =
      baseMessage === lastMessageRef.current
        ? `${baseMessage}\u00A0`
        : baseMessage;
    lastMessageRef.current = nextMessage;

    setCopyState(nextState);
    setStatusMessage(nextMessage);

    resetTimerRef.current = setTimeout(() => {
      setCopyState("idle");
      setStatusMessage("");
    }, resetDelayMs);
  }

  async function copy(text: string, messages?: CopyMessages): Promise<boolean> {
    if (!text) {
      return false;
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(text);
      announceStatus(
        "copied",
        messages?.successMessage ?? "Copied to clipboard.",
      );
      return true;
    } catch {
      announceStatus("error", messages?.errorMessage ?? "Copy failed.");
      return false;
    }
  }

  return { copyState, statusMessage, copy };
}
