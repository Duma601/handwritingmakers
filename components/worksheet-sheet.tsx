import type { WorksheetLayout } from "@/lib/worksheet";

/**
 * Paints layout data only. Settings and state stay outside this component.
 *
 * Tracing uses three SVG layers rather than CSS text-stroke.
 * stroke-dasharray on SVG <text> follows the glyph outline in current
 * browsers. CSS -webkit-text-stroke cannot dash that contour, so a dashed
 * tracing line would collapse into a solid halo. The baseline is its own
 * dashed line, and the site name sits in the footer band under the lines.
 */
export function WorksheetSheet({ layout }: { layout: WorksheetLayout }) {
  const { paint } = layout;
  const pageRule = `@page { size: ${layout.pageSize}; margin: 0; }
@media print {
  html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }
  .site-header, .site-footer, .no-print { display: none !important; }
  main { margin: 0 !important; padding: 0 !important; }
  .worksheet-scroll { overflow: visible !important; }
  .worksheet-page {
    margin: 0 !important;
    border-color: transparent !important;
    break-inside: avoid;
    page-break-inside: avoid;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}`;

  return (
    <article
      className="worksheet-page box-border flex flex-col overflow-hidden border border-neutral-300 bg-white text-neutral-950"
      data-paper={layout.paper}
      data-style={layout.style}
      style={{
        width: layout.pageWidth,
        height: layout.pageHeight,
        paddingTop: layout.topMargin,
        paddingRight: layout.sideMargin,
        paddingLeft: layout.sideMargin,
      }}
    >
      <style>{pageRule}</style>
      <div className="min-h-0 flex-1 overflow-hidden">
        {layout.lines.map((line) => (
          <svg
            key={line.id}
            role="img"
            aria-label={`Tracing line: ${line.text}`}
            width="100%"
            height={layout.rowHeightPx}
            viewBox={`0 0 ${layout.contentWidthPx} ${layout.rowHeightPx}`}
          >
            <line
              x1="0"
              y1={layout.baselinePx}
              x2={layout.contentWidthPx}
              y2={layout.baselinePx}
              stroke={paint.baselineStroke}
              strokeWidth="1"
              strokeDasharray={paint.baselineDasharray}
            />
            <text
              x="2"
              y={layout.baselinePx}
              fill={paint.glyphFill}
              fillOpacity={paint.glyphOpacity}
              stroke="none"
              fontSize={layout.fontSizePx}
              fontFamily={`var(${layout.fontCssVariable})`}
            >
              {line.text}
            </text>
            <text
              x="2"
              y={layout.baselinePx}
              fill="none"
              stroke={paint.stroke}
              strokeWidth={paint.strokeWidth}
              strokeDasharray={paint.strokeDasharray ?? undefined}
              strokeLinejoin="round"
              strokeLinecap="round"
              fontSize={layout.fontSizePx}
              fontFamily={`var(${layout.fontCssVariable})`}
            >
              {line.text}
            </text>
          </svg>
        ))}
      </div>
      <footer
        className="flex items-end justify-center"
        style={{ height: layout.footerHeight }}
      >
        {layout.watermark.enabled ? (
          <p className="text-[11px] leading-none text-neutral-300">
            {layout.watermark.text}
          </p>
        ) : null}
      </footer>
    </article>
  );
}
