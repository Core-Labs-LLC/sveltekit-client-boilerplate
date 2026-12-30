import { error } from '@sveltejs/kit'
import { blogEnabled } from '$lib/blog/config.js'
import { getPost } from '$lib/blog/api.js'

// Posts are published in the CMS without a redeploy, so this page is rendered
// per request. Never prerender it.
export const prerender = false

/** @type {import('./$types').PageLoad} */
export async function load({ fetch, params }) {
  if (!blogEnabled) error(404, 'Not found')
  const { post, failed } = await getPost(fetch, params.slug)
  if (failed) error(503, 'This post could not be loaded. Please try again in a moment.')
  if (!post) error(404, 'Not found')
  return { post }
}
