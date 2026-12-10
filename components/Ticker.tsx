"use client";

import { useState } from "react";

export default function Ticker({
  items,
  label = "Capabilities",
}: {
  items: readonly string[];
  label?: string;
}) {
  const [paused, setPaused] = useState(false);

  const group = (hidden: boolean) => (
    <div className="p-ticker-group" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <span key={`${hidden ? "b" : "a"}-${item}`}>
          <em>{String(index + 1).padStart(2, "0")}</em>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <section className="p-ticker" aria-label={label}>
      <div className={`p-ticker-track${paused ? " is-paused" : ""}`}>
        {group(false)}
        {group(true)}
      </div>
      <button
        type="button"
        className="p-ticker-toggle"
        aria-pressed={paused}
        aria-label={paused ? `Resume ${label} ticker` : `Pause ${label} ticker`}
        onClick={() => setPaused((value) => !value)}
      >
        <span aria-hidden="true">{paused ? "Play" : "Pause"}</span>
      </button>
    </section>
  );
}
