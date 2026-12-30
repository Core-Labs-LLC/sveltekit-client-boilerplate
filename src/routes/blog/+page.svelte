<script>
  import { BLOG } from '$lib/blog/config.js'
  import { formatDate, jsonLdTag } from '$lib/blog/api.js'

  let { data } = $props()

  const pageUrl = `${BLOG.siteUrl}${BLOG.basePath}`
  const title = `${BLOG.heading} — ${BLOG.siteName}`
  const description = BLOG.intro
  const ogImage = `${BLOG.siteUrl}/og-image.png`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: title,
    url: pageUrl,
    description,
    publisher: { '@type': 'Organization', name: BLOG.siteName, url: BLOG.siteUrl },
  }

  const newerHref = $derived(
    data.page > 2 ? `${BLOG.basePath}?page=${data.page - 1}` : BLOG.basePath,
  )
  const olderHref = $derived(`${BLOG.basePath}?page=${data.page + 1}`)
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={pageUrl} />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={BLOG.siteName} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={pageUrl} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />

  {@html jsonLdTag(jsonLd)}
</svelte:head>

<main id="main-content" class="bg-surface">
  <section class="mx-auto max-w-6xl px-6 py-16 sm:py-24">
    <header class="max-w-2xl">
      <h1 class="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        {BLOG.heading}
      </h1>
      <p class="mt-4 text-lg text-ink-muted">{BLOG.intro}</p>
    </header>

    {#if data.failed}
      <p class="mt-12 rounded-token border border-line bg-surface-alt px-6 py-10 text-center text-ink-muted">
        Our posts could not be loaded right now. Please try again in a moment.
      </p>
    {:else if data.posts.length === 0}
      <p class="mt-12 rounded-token border border-line bg-surface-alt px-6 py-10 text-center text-ink-muted">
        {data.page > 1 ? 'There are no more posts.' : 'No posts yet. Check back soon.'}
      </p>
    {:else}
      <ul class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {#each data.posts as post, index (post.id)}
          <li>
            <article class="group relative flex h-full flex-col overflow-hidden rounded-token border border-line bg-surface">
              {#if post.featured_image}
                <img
                  src={post.featured_image}
                  alt=""
                  width="1200"
                  height="675"
                  class="aspect-video w-full object-cover"
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              {/if}
              <div class="flex flex-1 flex-col p-6">
                {#if post.published_date}
                  <time datetime={post.published_date} class="text-sm text-ink-muted">
                    {formatDate(post.published_date)}
                  </time>
                {/if}
                <h2 class="mt-2 font-display text-xl font-semibold text-ink">
                  <!-- The stretched link makes the whole card one tap target. -->
                  <a
                    href="{BLOG.basePath}/{post.slug}"
                    class="after:absolute after:inset-0 group-hover:underline"
                  >
                    {post.title}
                  </a>
                </h2>
                {#if post.excerpt}
                  <p class="mt-3 line-clamp-3 text-ink-muted">{post.excerpt}</p>
                {/if}
              </div>
            </article>
          </li>
        {/each}
      </ul>
    {/if}

    {#if data.page > 1 || data.hasMore}
      <nav aria-label="More posts" class="mt-12 flex items-center justify-between gap-4">
        {#if data.page > 1}
          <a
            href={newerHref}
            class="inline-flex min-h-11 items-center rounded-token border border-line px-5 font-semibold text-ink hover:bg-surface-alt"
          >
            Newer posts
          </a>
        {:else}
          <span></span>
        {/if}
        {#if data.hasMore}
          <a
            href={olderHref}
            class="inline-flex min-h-11 items-center rounded-token border border-line px-5 font-semibold text-ink hover:bg-surface-alt"
          >
            Older posts
          </a>
        {/if}
      </nav>
    {/if}
  </section>
</main>
