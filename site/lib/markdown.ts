import { isValidElement, type ReactNode } from "react";

const REPO_BLOB = "https://github.com/Facilitra/admin-kit/blob/main/";

/** The id GitHub gives a heading, so the README's own `#anchors` keep working here. */
export function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N} _-]/gu, "")
    .replace(/ /g, "-");
}

/** In-page and absolute links stay; repo-relative ones (`./LICENSE`) go to the file on GitHub. */
export function resolveHref(href: string): string {
  if (href.startsWith("#") || /^[a-z][a-z\d+.-]*:/i.test(href)) return href;
  return REPO_BLOB + href.replace(/^\.\//, "");
}

/** The plain text of rendered heading children, inline code included. */
export function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}
