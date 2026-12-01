/**
 * Where keyboard focus should go when a list item is about to leave the list:
 * the item after it, else the item before it, else `fallback`.
 *
 * A row that is deleted, resolved or filtered out takes the focused button
 * with it, and the browser then puts focus on `<body>`, back at the top of the
 * page. Call this before the action runs, while the item is still in the DOM,
 * and focus the result once the action succeeds:
 *
 *     const next = nextFocusTarget(buttonRef.current, "[data-row]", listEl);
 *     const result = await action();
 *     if (result.success) next?.focus();
 *
 * The items and the fallback must be focusable (`tabIndex={-1}` on a `<li>` or
 * `<tr>`) and named (`aria-label`), so a screen reader says where it landed.
 */
export function nextFocusTarget(
  from: Element | null,
  itemSelector: string,
  fallback?: HTMLElement | null,
): HTMLElement | null {
  const item = from?.closest(itemSelector);
  const candidates = [item?.nextElementSibling, item?.previousElementSibling];
  for (const el of candidates) {
    if (el instanceof HTMLElement && el.matches(itemSelector)) return el;
  }
  return fallback ?? null;
}
