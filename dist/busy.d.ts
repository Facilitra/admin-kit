import type { MouseEvent } from "react";
declare function swallow(e: MouseEvent): void;
/**
 * Props for a button whose action is running: `{...busyProps(pending)}`.
 *
 * `disabled` takes a button out of the tab order, so a keyboard user who just
 * pressed it lands on `<body>` and has to walk the page again. This keeps the
 * button focusable, tells assistive tech it is unavailable (`aria-disabled`),
 * and swallows the click so the action cannot fire twice.
 *
 * It does not dim the button. The kit's own buttons carry
 * `aria-disabled:opacity-50`; for the app's buttons add one rule to
 * globals.css (see "Busy buttons" in the README).
 *
 * Not for submit buttons: Enter in a field submits a form unless its submit
 * button is really disabled. Not for selects either: `aria-disabled` does not
 * stop a change, so ignore the change in the handler while busy.
 */
export declare function busyProps(busy: boolean): {
    readonly "aria-disabled": true;
    readonly onClickCapture: typeof swallow;
} | {
    readonly "aria-disabled"?: undefined;
    readonly onClickCapture?: undefined;
};
export {};
