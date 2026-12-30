"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Without clipboard access the address is still selectable next to it.
    }
  }

  const Icon = copied ? Check : Copy;

  return (
    <>
      <button
        type="button"
        className="icon-button"
        onClick={copy}
        aria-label="Copy email address"
        title="Copy email address"
      >
        <Icon aria-hidden size={18} strokeWidth={2} />
      </button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
}
