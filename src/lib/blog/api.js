import { BLOG } from './config.js'

// Reads the site's posts from the Core Labs blog API. Only published posts
// come back, newest first. Each post arrives with its body already rendered
// (`content_html`) and a short `excerpt`, so nothing here parses markdown.

const API = 'https://api.corelabs.digital/blog-posts'

/**
 * One page of posts for the listing, without their bodies.
 * @param {typeof fetch} fetchFn the load function's fetch
 * @param {number} page 1-based
 * @returns {Promise<{ posts: any[], hasMore: boolean, failed: boolean }>}
 */
export async function listPosts(fetchFn, page = 1) {
  const limit = BLOG.postsPerPage
  const offset = (Math.max(1, page) - 1) * limit
  try {
    const res = await fetchFn(`${API}/${BLOG.appId}?summary=1&limit=${limit}&offset=${offset}`)
    if (!res.ok) return { posts: [], hasMore: false, failed: true }
    const { blogPosts, pagination } = await res.json()
    return { posts: blogPosts ?? [], hasMore: Boolean(pagination?.hasMore), failed: false }
  } catch {
    // The page still renders, with a message, when the API cannot be reached.
    return { posts: [], hasMore: false, failed: true }
  }
}

/**
 * One post by its slug. `null` when there is no such published post.
 * @param {typeof fetch} fetchFn the load function's fetch
 * @param {string} slug
 * @returns {Promise<{ post: any | null, failed: boolean }>}
 */
export async function getPost(fetchFn, slug) {
  try {
    const res = await fetchFn(`${API}/${BLOG.appId}/${encodeURIComponent(slug)}`)
    if (res.status === 404) return { post: null, failed: false }
    if (!res.ok) return { post: null, failed: true }
    const { blogPost } = await res.json()
    return { post: blogPost ?? null, failed: false }
  } catch {
    return { post: null, failed: true }
  }
}

/**
 * The post's body as HTML. Blog content is trusted CMS content.
 * @param {{ content_html?: string, content?: string, content_type?: string }} post
 */
export function postBody(post) {
  if (typeof post.content_html === 'string') return post.content_html
  return post.content_type === 'html' ? (post.content ?? '') : ''
}

/**
 * "March 4, 2026". Dates are shown in UTC so the server and the browser agree.
 * @param {string | null | undefined} iso
 */
export function formatDate(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

/**
 * JSON-LD for a <script> tag. `<` is escaped so text in a post can never close
 * the tag.
 * @param {object} data
 */
export function jsonLdTag(data) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return `<script type="application/ld+json">${json}<\/script>`
}
