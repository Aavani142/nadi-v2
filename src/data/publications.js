/**
 * NADI's research papers, reports and briefs: the "Publications" list on the Research page.
 *
 * With Supabase connected (lib/supabase.js) they come from its `publications` table, which staff edit at
 * /admin (the PDF itself goes to the `publications` storage bucket); otherwise from
 * `research.publications` in data/network.js, empty until NADI supplies verified publications.
 *
 * Publication shape
 *   id           string   unique slug
 *   title        string
 *   authors      string|null
 *   type         'Paper' | 'Report' | 'Brief'
 *   publishedOn  string|null  ISO date, YYYY-MM-DD
 *   summary      string|null
 *   url          string   the uploaded PDF, or an external link (journal, DOI)
 */
import { getSupabase } from '../lib/supabase.js'
import { research } from './network.js'

export const PUBLICATION_TYPES = ['Paper', 'Report', 'Brief']

export function fromRow(r) {
  return {
    id: r.slug, dbId: r.id, title: r.title, authors: r.authors, type: r.type, publishedOn: r.published_on,
    summary: r.summary, url: r.file_url || r.external_url, published: !!r.published,
  }
}

let cache = null
/** Published publications, newest first. */
export function loadPublications() {
  if (!cache) {
    cache = (async () => {
      const sb = await getSupabase()
      let list = research.publications
      if (sb) {
        const { data, error } = await sb.from('publications').select('*').eq('published', true)
        if (error) console.warn('[publications] falling back to the built-in list:', error.message)
        else list = data.map(fromRow)
      }
      return [...list].sort((a, b) => (b.publishedOn || '').localeCompare(a.publishedOn || ''))
    })()
  }
  return cache
}
