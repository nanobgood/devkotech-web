/** Strip control chars and limit length — defense in depth for form fields. */
export function sanitizeText(input: string, max = 2000): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/<[^>]*>/g, "")
    .trim()
    .slice(0, max);
}

export function sanitizeEmail(input: string): string {
  return sanitizeText(input, 254).toLowerCase();
}
