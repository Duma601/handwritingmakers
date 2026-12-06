"use client";

import { useState } from "react";

export function HelpTip({ label, text }: { label: string; text: string }) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="inline-flex h-7 w-7 items-center justify-center rounded-full border-[2.5px] border-ink bg-white text-sm font-extrabold"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        ?
      </button>
      {open ? (
        <span
          role="tooltip"
          className="absolute top-1/2 left-[calc(100%+10px)] z-50 w-56 -translate-y-1/2 rounded-xl border-[2.5px] border-ink bg-white px-3 py-2 text-left text-sm leading-5 font-semibold text-ink shadow-[4px_4px_0_#1F2C38]"
        >
          <span className="absolute top-1/2 -left-[7px] h-3 w-3 -translate-y-1/2 rotate-45 border-b-[2.5px] border-l-[2.5px] border-ink bg-white" />
          {text}
        </span>
      ) : null}
    </span>
  );
}
