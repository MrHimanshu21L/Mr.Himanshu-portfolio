"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CopyCredentialButtonProps {
  value: string;
  label?: string;
}

export function CopyCredentialButton({
  value,
  label = "credential ID",
}: CopyCredentialButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label} ${value}`}
      title={copied ? "Copied!" : `Copy ${value}`}
      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border border-border bg-surface hover:bg-surface-hover hover:border-primary/40 text-[10px] font-medium text-foreground-secondary hover:text-foreground transition-colors"
    >
      {copied ? (
        <>
          <Check className="w-2.5 h-2.5 text-success shrink-0" />
          <span className="text-success">Copied</span>
        </>
      ) : (
        <Copy className="w-2.5 h-2.5 shrink-0" />
      )}
    </button>
  );
}
