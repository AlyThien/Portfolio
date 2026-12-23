'use client';

/** Pages are built ahead of time, so the browser corrects the year if the build is older than New Year. */
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
