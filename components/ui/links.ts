import type { LinkItem } from "@/types/templates.types";

/** Whether a nav link matches the active route (or is a sub-route of it) */
export const isCurrent = (url: string, pathname: string): boolean => {
  if (url === "/") return pathname === "/";
  return pathname === url || pathname.startsWith(`${url}/`);
};

/** Opens external http/https links safely in a new tab */
export const external = (url: string) =>
  /^https?:\/\//.test(url) ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};

/** Extracts unique trailing slugs from item URLs */
export const slugsOf = (items?: Array<{ url: string }>): string[] =>
  Array.from(
    new Set(
      (items ?? [])
        .map((item) => item.url.split("/").filter(Boolean).pop() ?? "")
        .filter(Boolean),
    ),
  );

/** Picks footer links matching requested IDs */
export const pickLinks = (links: LinkItem[], ids: string[]): LinkItem[] =>
  ids.map((id) => links.find((item) => item.id === id)).filter((item): item is LinkItem => Boolean(item));
