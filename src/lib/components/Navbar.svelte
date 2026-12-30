<script>
  // Navbar — self-contained component (CMS convention): rendered only in
  // +layout.svelte, no props, no section markers. Hardcode content here.
  import { BLOG, blogEnabled } from '$lib/blog/config.js'

  const links = [
    { label: 'Home', href: '/#hero' },
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/#about' },
    // Shows once the blog is switched on in src/lib/blog/config.js.
    ...(blogEnabled ? [{ label: BLOG.heading, href: BLOG.basePath }] : []),
    { label: 'Contact', href: '/#contact' },
  ]

  // Phone menu: the links above sit behind a button below the `md` breakpoint.
  let open = $state(false)

  /** @param {KeyboardEvent} event */
  function closeOnEscape(event) {
    if (event.key === 'Escape') open = false
  }
</script>

<svelte:window onkeydown={closeOnEscape} />

<header class="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
  <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
    <a href="/#hero" class="text-xl font-bold text-gray-900">Your Brand</a>
    <ul class="hidden gap-8 md:flex">
      {#each links as link}
        <li><a href={link.href} class="text-sm text-gray-600 hover:text-gray-900">{link.label}</a></li>
      {/each}
    </ul>
    <div class="flex items-center gap-2">
      <a
        href="/#contact"
        class="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
      >
        Get in touch
      </a>
      <button
        type="button"
        class="flex h-11 w-11 items-center justify-center rounded-lg text-gray-900 hover:bg-gray-100 md:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onclick={() => (open = !open)}
      >
        <svg
          class="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          {#if open}
            <path d="M6 6l12 12M18 6L6 18" />
          {:else}
            <path d="M4 7h16M4 12h16M4 17h16" />
          {/if}
        </svg>
      </button>
    </div>
  </nav>
  {#if open}
    <ul id="mobile-menu" class="border-t border-gray-200 px-6 py-2 md:hidden">
      {#each links as link}
        <li>
          <a
            href={link.href}
            class="block py-3 text-base text-gray-700 hover:text-gray-900"
            onclick={() => (open = false)}
          >
            {link.label}
          </a>
        </li>
      {/each}
    </ul>
  {/if}
</header>
