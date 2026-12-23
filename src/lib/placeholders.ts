/** Matches [TEXT IN CAPITALS], the marker for information that still has to be filled in. */
const PLACEHOLDER = /(\[[A-Z][A-Z0-9 ,.'/&-]+\])/;

export const hasPlaceholder = (value: unknown) => PLACEHOLDER.test(JSON.stringify(value) ?? '');

/** Drops unfinished entries when placeholders are turned off, and keeps the list as it is otherwise. */
export const visibleItems = <T>(items: T[], showPlaceholders: boolean) =>
  showPlaceholders ? items : items.filter((item) => !hasPlaceholder(item));

/** Splits text so that odd positions are placeholders and even positions are ordinary text. */
export const splitPlaceholders = (text: string) => text.split(new RegExp(PLACEHOLDER, 'g'));
