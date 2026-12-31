/** Joins class names and skips empty ones. */
export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/** Use as a `ref`. Scrolls a new message into view, clear of the fixed bar. */
export function reveal(element: HTMLElement | null) {
  element?.scrollIntoView({ block: "nearest" });
}
