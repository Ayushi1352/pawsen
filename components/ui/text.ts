/** Replaces `{key}` placeholders in localized UI copy */
export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));

/** Formats numeric stats cleanly */
export const formatNumber = (value: number): string =>
  Number.isInteger(value) ? value.toLocaleString("en-US") : Math.round(value).toLocaleString("en-US");
