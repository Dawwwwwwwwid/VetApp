/**
 * Turns the ?next= value from the login page into a safe in-site URL.
 * Only plain paths like "/Profile" or "/digitalAppointmentCardCreation?vet=sarah-miller&type=long"
 * are accepted, so the link can't send people to another website.
 */
export function safeNextUrl(next: string | null, fallback: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (next && /^\/[A-Za-z0-9/_-]*(\?[A-Za-z0-9=&%._-]*)?$/.test(next) && !next.startsWith('//')) {
    return `${base}${next}`;
  }
  return fallback;
}
