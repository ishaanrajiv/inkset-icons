/**
 * Create a local SVG for a labelled control. Supply a label only when the
 * image itself conveys information outside the containing control.
 */
export function createIcon(icon, { size = 24, saved = false, label } = {}) {
  if (!Number.isFinite(size) || size <= 0) throw new RangeError("Size must be positive and finite");
  if (saved && !icon.saved) throw new TypeError("Only Bookmark has a saved drawing");
  const body = saved ? icon.saved : (size <= 16 && icon.compact) || icon.body;
  const node = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  node.setAttribute("viewBox", "0 0 24 24");
  node.setAttribute("width", String(size));
  node.setAttribute("height", String(size));
  node.setAttribute("fill", "currentColor");
  node.setAttribute("focusable", "false");
  if (label?.trim()) {
    node.setAttribute("role", "img");
    node.setAttribute("aria-label", label.trim());
  } else {
    node.setAttribute("aria-hidden", "true");
  }
  // Body strings come only from the generated icon constants. Never pass
  // arbitrary markup or user-provided data as a drawing.
  node.innerHTML = body;
  return node;
}
