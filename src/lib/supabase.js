/**
 * The connection to NADI's Supabase project (events, publications and their uploaded files).
 *
 * Configured by two public values, set in `.env.local` for development and in Vercel → Settings →
 * Environment Variables for the live site (see `.env.example`):
 *   VITE_SUPABASE_URL        https://<project-ref>.supabase.co
 *   VITE_SUPABASE_ANON_KEY   the project's anon / publishable key (safe in the browser: the database's
 *                            row-level security decides what it may read and write)
 *
 * Until both are set the site runs on the built-in lists in data/events.js and data/network.js.
 * The client library is loaded only when it is first needed, so the homepage does not carry it.
 */
const env = import.meta.env || {} // (empty when a script runs these files outside Vite)
const URL = env.VITE_SUPABASE_URL
const KEY = env.VITE_SUPABASE_ANON_KEY

export const supabaseConfigured = Boolean(URL && KEY)

let client = null
/** The Supabase client, or null when the site is not connected to a project. */
export async function getSupabase() {
  if (!supabaseConfigured) return null
  if (!client) {
    const { createClient } = await import('@supabase/supabase-js')
    client = createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true } })
  }
  return client
}

/** Storage buckets (created by supabase/migrations/0001_nadi_content.sql). */
export const BUCKETS = { events: 'event-images', publications: 'publications' }
