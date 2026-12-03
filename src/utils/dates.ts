const long = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'Asia/Seoul',
});

const short = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  timeZone: 'Asia/Seoul',
});

/** "December 1, 2026" */
export const formatDate = (d: Date): string => long.format(d);

/** "Dec 2026" */
export const formatMonth = (d: Date): string => short.format(d);

/** "2026-12-01" for <time datetime> */
export const isoDate = (d: Date): string => d.toISOString().slice(0, 10);
