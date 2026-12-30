import { error } from '@sveltejs/kit'
import { blogEnabled } from '$lib/blog/config.js'
import { listPosts } from '$lib/blog/api.js'

// Posts are published in the CMS without a redeploy, so this page is rendered
// per request. Never prerender it.
export const prerender = false

/** @type {import('./$types').PageLoad} */
export async function load({ fetch, url }) {
  if (!blogEnabled) error(404, 'Not found')
  const page = Math.max(1, Number.parseInt(url.searchParams.get('page') || '1', 10) || 1)
  return { page, ...(await listPosts(fetch, page)) }
}
