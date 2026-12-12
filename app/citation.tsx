"use client";

import { useState } from "react";

export default function Citation({ entry }: { entry: string }) {
  const [status, setStatus] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(entry);
      setStatus("Copied");
    } catch {
      setStatus("Select the text below to copy");
    }
  }

  return (
    <details onToggle={() => setStatus("Copy")}>
      <summary>BibTeX</summary>
      <div className="citation">
        <button type="button" onClick={copy} aria-live="polite">{status}</button>
        <pre>{entry}</pre>
      </div>
    </details>
  );
}
