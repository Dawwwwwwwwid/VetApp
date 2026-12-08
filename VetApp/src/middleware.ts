import { defineMiddleware } from 'astro:middleware';
import { getCurrentUser } from './lib/auth';

// Pages that need a logged-in owner. Paths are relative to the site's base URL.
const PROTECTED = ['/Profile', '/PetProfile', '/PetSelection', '/digitalAppointmentCardCreation'];

export const onRequest = defineMiddleware(async (context, next) => {
  context.locals.user = await getCurrentUser(context.cookies);

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path = context.url.pathname.slice(base.length).replace(/\/$/, '') || '/';

  if (PROTECTED.includes(path) && !context.locals.user) {
    return context.redirect(`${base}/Login?next=${encodeURIComponent(path + context.url.search)}`);
  }

  return next();
});
