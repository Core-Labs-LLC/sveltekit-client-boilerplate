<script>
  import { BLOG } from '$lib/blog/config.js'
  import { formatDate, jsonLdTag, postBody } from '$lib/blog/api.js'

  let { data } = $props()

  const post = $derived(data.post)
  const pageUrl = $derived(`${BLOG.siteUrl}${BLOG.basePath}/${post.slug}`)
  const title = $derived(`${post.meta_title || post.title} — ${BLOG.siteName}`)
  const description = $derived(post.meta_description || post.excerpt || BLOG.intro)
  const ogImage = $derived(post.featured_image || `${BLOG.siteUrl}/og-image.png`)

  const organization = { '@type': 'Organization', name: BLOG.siteName, url: BLOG.siteUrl }
  const jsonLd = $derived([
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      datePublished: post.published_date,
      dateModified: post.updated_at || post.published_date,
      ...(post.featured_image ? { image: post.featured_image } : {}),
      author: organization,
      publisher: organization,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BLOG.siteUrl },
        {
          '@type': 'ListItem',
          position: 2,
          name: BLOG.heading,
          item: `${BLOG.siteUrl}${BLOG.basePath}`,
        },
        { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
      ],
    },
  ])
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={pageUrl} />

  <meta property="og:type" content="article" />
  <meta property="og:site_name" content={BLOG.siteName} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={pageUrl} />
  <meta property="og:image" content={ogImage} />
  {#if post.published_date}
    <meta property="article:published_time" content={post.published_date} />
  {/if}

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />

  {@html jsonLdTag(jsonLd)}
</svelte:head>

<main id="main-content" class="bg-surface">
  <article class="mx-auto max-w-3xl px-6 py-16 sm:py-24">
    <a
      href={BLOG.basePath}
      class="inline-flex min-h-11 items-center text-sm font-semibold text-ink-muted hover:text-ink"
    >
      ← All posts
    </a>

    <header class="mt-4">
      <h1 class="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        {post.title}
      </h1>
      {#if post.published_date}
        <time datetime={post.published_date} class="mt-4 block text-ink-muted">
          {formatDate(post.published_date)}
        </time>
      {/if}
    </header>

    {#if post.featured_image}
      <img
        src={post.featured_image}
        alt=""
        width="1200"
        height="675"
        class="mt-10 aspect-video w-full rounded-token object-cover"
        fetchpriority="high"
      />
    {/if}

    <!-- The body arrives as HTML from the CMS. The prose classes tie its
         colours to the site's tokens, so it follows the brand. -->
    <div
      class="prose prose-lg mt-10 max-w-none text-ink prose-headings:font-display prose-headings:text-ink prose-a:text-brand prose-blockquote:border-line prose-blockquote:text-ink-muted prose-strong:text-ink prose-img:rounded-token prose-hr:border-line"
    >
      {@html postBody(post)}
    </div>
  </article>
</main>
