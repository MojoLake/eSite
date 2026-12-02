<script lang="ts">
  import { page } from "$app/state";
  import "../app.css";
  let { children } = $props();
</script>

<svelte:head>
  <title>Elias Simojoki</title>
  <meta name="description" content="Into computers, mathematics and philosophy. Writing and projects by Elias Simojoki." />
</svelte:head>

<div class="site">
  <nav aria-label="Main navigation">
    <a href="/" aria-current={page.url.pathname === "/" ? "page" : undefined}>Home</a>
    <a href="/me" aria-current={page.url.pathname === "/me" ? "page" : undefined}>Me</a>
    <a href="/blogs" aria-current={page.url.pathname.startsWith("/blogs") ? "page" : undefined}>Blog index</a>
    <a href="/resources" aria-current={page.url.pathname === "/resources" ? "page" : undefined}>Stuff I like</a>
  </nav>
  <main>{@render children()}</main>
  <footer>
    <a href="mailto:simo.simojoki@gmail.com">Email</a>
    <a href="https://github.com/MojoLake">GitHub</a>
    <a href="https://www.linkedin.com/in/elias-simojoki/">LinkedIn</a>
    <a href="https://x.com/elias_simojoki">X</a>
    <a href="/publickey">PGP</a>
  </footer>
</div>
