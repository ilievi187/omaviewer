export type PageNavAction = "next" | "prev" | null;

/**
 * Resolve a viewer arrow key into a page navigation action.
 *
 * The viewer must not navigate its document while a modal dialog is open or
 * while the user is typing in an input: the key event would otherwise leak
 * past the dialog and change the hidden page behind it.
 */
export function resolvePageNavAction(
  key: string,
  modalOpen: boolean,
  target: EventTarget | null
): PageNavAction {
  if (modalOpen) return null;
  const tag = (target as HTMLElement | null)?.tagName;
  if (tag === "INPUT") return null;
  if (key === "ArrowRight") return "next";
  if (key === "ArrowLeft") return "prev";
  return null;
}
