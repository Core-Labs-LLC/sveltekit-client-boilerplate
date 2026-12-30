<script>
  import '../app.css'
  import { onMount } from 'svelte'
  import { afterNavigate } from '$app/navigation'
  import { announcePage, connectStudio } from '$lib/studio-bridge.js'
  import { captureAttribution } from '$lib/attribution.js'
  import Navbar from '$lib/components/Navbar.svelte'
  import Footer from '$lib/components/Footer.svelte'

  let { children } = $props()

  // Core Labs Studio bridge (do not remove): when this site renders inside the
  // Studio's preview frame, report the page being shown and support
  // point-and-edit. Does nothing outside an iframe. See $lib/studio-bridge.js.
  afterNavigate(announcePage)
  onMount(connectStudio)

  // Core Labs lead attribution (do not remove): remembers how the visitor
  // arrived so a form they submit can say so. See $lib/attribution.js.
  onMount(captureAttribution)
</script>

<!-- Skip link (accessibility): lets keyboard/screen-reader users jump past the nav.
     Targets the `id="main-content"` on each page's <main> element. -->
<a
  href="#main-content"
  class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-gray-900 focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
>
  Skip to content
</a>

<Navbar />
{@render children()}
<Footer />
