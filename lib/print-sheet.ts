export function printSheet(sheetId: string) {
  const node = document.querySelector(`[data-sheet-id="${sheetId}"]`);
  if (!node) return;
  document.querySelectorAll(".is-print-source").forEach((element) => {
    element.classList.remove("is-print-source");
  });
  node.classList.add("is-print-source");
  const restore = () => {
    window.removeEventListener("afterprint", restore);
    const live = document.querySelector('[data-sheet-id="live"]');
    if (!live || sheetId === "live") return;
    node.classList.remove("is-print-source");
    live.classList.add("is-print-source");
  };
  window.addEventListener("afterprint", restore);
  window.print();
}
