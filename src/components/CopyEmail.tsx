"use client";

import { useState } from "react";
import { site } from "@/content/site";

export function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2200);
  };
  return (
    <span className="flex flex-wrap items-center gap-x-4">
      <a href={`mailto:${site.email}`} className="link break-all py-2">{site.email}</a>
      <button type="button" onClick={copy} className="min-h-11 font-sans text-sm font-bold">
        <span aria-live="polite">
          {state === "copied" ? "Copied" : state === "failed" ? "Select the address to copy" : "Copy"}
        </span>
      </button>
    </span>
  );
}
