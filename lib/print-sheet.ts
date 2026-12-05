export function printSheet(sheetId: string) {
  const node = document.querySelector(`[data-sheet-id="${sheetId}"]`);
  if (!(node instanceof HTMLElement)) return;
  const parent = node.parentElement;
  const next = node.nextSibling;
  document.querySelectorAll(".is-print-source").forEach((element) => {
    element.classList.remove("is-print-source");
  });
  node.classList.add("is-print-source");

  const mount = document.createElement("div");
  mount.className = "print-mount";
  mount.appendChild(node);
  document.body.appendChild(mount);
  document.body.classList.add("is-printing-sheet");

  const restore = () => {
    window.removeEventListener("afterprint", restore);
    document.body.classList.remove("is-printing-sheet");
    if (parent) {
      if (next && next.parentNode === parent) parent.insertBefore(node, next);
      else parent.appendChild(node);
    }
    mount.remove();
    const live = document.querySelector('[data-sheet-id="live"]');
    if (!live || sheetId === "live") return;
    node.classList.remove("is-print-source");
    live.classList.add("is-print-source");
  };
  window.addEventListener("afterprint", restore);
  window.print();
}
