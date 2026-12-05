"use client";

import { useEffect, useRef, useState } from "react";
import { WorksheetSheet } from "@/components/worksheet-sheet";
import type { WorksheetLayout } from "@/lib/worksheet";

export function ScaledSheet({
  layout,
  printSource = false,
  sheetId = "live",
}: {
  layout: WorksheetLayout;
  printSource?: boolean;
  sheetId?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.45);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => {
      const width = el.clientWidth;
      if (width > 0) setScale(width / layout.pageWidthPx);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [layout.pageWidthPx]);

  return (
    <div ref={frame} className="preview-scale w-full overflow-hidden">
      <div className="relative" style={{ height: layout.pageHeightPx * scale }}>
        <div
          className="absolute top-0 left-0"
          style={{
            width: layout.pageWidthPx,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <WorksheetSheet
            layout={layout}
            printSource={printSource}
            sheetId={sheetId}
          />
        </div>
      </div>
    </div>
  );
}
