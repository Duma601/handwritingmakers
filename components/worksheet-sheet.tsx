import type { WorksheetLayout } from "@/lib/worksheet";

/**
 * Paints layout data only. Settings and state stay outside this component.
 *
 * Tracing uses three SVG layers rather than CSS text-stroke.
 * stroke-dasharray on SVG <text> follows the glyph outline in current
 * browsers. CSS -webkit-text-stroke cannot dash that contour, so a dashed
 * tracing line would collapse into a solid halo. Guide marks sit in that
 * same layer: one dashed baseline, or a four-line staff whose top and bottom
 * lines are solid and whose two middle lines are dashed. The middle band is
 * the font's x-height, and the other two bands match it.
 * The site name sits in the footer band, under the tracing.
 */
export function WorksheetSheet({
  layout,
  printSource = false,
  sheetId = "live",
}: {
  layout: WorksheetLayout;
  printSource?: boolean;
  sheetId?: string;
}) {
  const { paint } = layout;

  return (
    <article
      data-sheet-id={sheetId}
      className={`worksheet-page box-border flex flex-col overflow-hidden bg-white text-neutral-500 ${printSource ? "is-print-source" : ""}`}
      data-paper={layout.paper}
      data-style={layout.style}
      data-guide={layout.guide}
      style={{
        width: layout.pageWidth,
        height: layout.pageHeight,
        paddingTop: layout.topMargin,
        paddingRight: layout.sideMargin,
        paddingLeft: layout.sideMargin,
      }}
    >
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
            {layout.guideLines.map((guide) => (
              <line
                key={guide.id}
                x1="0"
                y1={guide.y}
                x2={layout.contentWidthPx}
                y2={guide.y}
                stroke={paint.baselineStroke}
                strokeWidth={guide.dashed ? 1.15 : 1.6}
                strokeDasharray={guide.dashed ? paint.baselineDasharray : undefined}
              />
            ))}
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
          <p className="font-body text-[11px] leading-none text-neutral-300">
            {layout.watermark.text}
          </p>
        ) : null}
      </footer>
    </article>
  );
}
