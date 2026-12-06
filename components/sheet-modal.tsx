"use client";

import { useEffect } from "react";
import { ScaledSheet } from "@/components/scaled-sheet";
import type { WorksheetLayout } from "@/lib/worksheet";

export function SheetModal({
  title,
  layout,
  actionLabel,
  onAction,
  onClose,
  sheetId = "modal",
}: {
  title: string;
  layout: WorksheetLayout;
  actionLabel: string;
  onAction: () => void;
  onClose: () => void;
  sheetId?: string;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="sheet-modal fixed inset-0 z-40 flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        aria-label="Close preview"
        className="no-print absolute inset-0 bg-ink/40"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="sticker relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col bg-white"
      >
        <div className="no-print flex items-center justify-between gap-3 border-b-[2.5px] border-ink px-4 py-3">
          <h2 className="font-display text-2xl text-ink">{title}</h2>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-[2.5px] border-ink text-xl font-extrabold"
            onClick={onClose}
            aria-label="Close"
          >
            X
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto bg-paper p-4">
          <ScaledSheet layout={layout} sheetId={sheetId} />
        </div>
        <div className="no-print border-t-[2.5px] border-ink px-4 py-3">
          <button type="button" className="btn btn-sun w-full" onClick={onAction}>
            {actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
