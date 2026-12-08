import type { APIRoute } from 'astro';
import { deleteSession } from '../lib/auth';

// POST only, so a link or image on another site can't log someone out.
export const POST: APIRoute = async ({ cookies, redirect }) => {
  await deleteSession(cookies);
  return redirect(import.meta.env.BASE_URL);
};
