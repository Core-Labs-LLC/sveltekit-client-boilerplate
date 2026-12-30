// The site's blog. Posts are written in the Core Labs CMS; these pages only
// show them.
//
// The blog is OFF until `appId` is set: /blog answers 404, and the nav, footer
// and sitemap leave it out. To turn it on:
//   1. Set `appId` to the site's app id. It comes with the task — never guess it.
//   2. Set `siteName` and `siteUrl` to match the home page's.
//   3. Restyle the two pages under src/routes/blog to match the rest of the site.
// To serve it somewhere other than /blog, rename src/routes/blog and change
// `basePath` to match.
export const BLOG = {
  appId: '',
  basePath: '/blog',
  siteName: 'Your Brand',
  siteUrl: 'https://example.com',
  heading: 'Blog',
  intro: 'News, advice and updates from our team.',
  postsPerPage: 9,
}

export const blogEnabled = Boolean(BLOG.appId)
