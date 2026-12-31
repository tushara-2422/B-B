const indian = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

/** 120000 becomes 1,20,000 */
export const number = (n: number) => indian.format(n);
export const rupees = (n: number) => `₹${indian.format(n)}`;
/** Reads a number out of typed text such as "1,200". */
export const parseNumber = (text: string) => Number(text.replace(/[^\d.]/g, '')) || 0;

export const PHONE_PATTERN = '[0-9+\\s\\-]{7,}';
export const isPhone = (text: string) => new RegExp(`^(?:${PHONE_PATTERN})$`).test(text);
