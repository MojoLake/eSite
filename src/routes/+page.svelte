<script lang="ts">
  import ListComponent from "$lib/components/ListComponent.svelte";
  let { data } = $props();
</script>

<svelte:head>
  <script src="/post-order.js" defer></script>
</svelte:head>

<header>
  <h1>Elias Simojoki</h1>
  <p>Into computers, mathematics and philosophy.</p>
</header>

<div class="writing">
  <section aria-labelledby="selected">
    <h2 id="selected">Selected Writing</h2>
    <ListComponent items={data.selectedPosts} basePath="blogs" />
  </section>
  <section id="chronological-posts" aria-labelledby="all-posts">
    <h2 id="all-posts">All posts <span>— <button id="post-order" type="button" aria-label="Show oldest posts first" disabled>newest first</button></span></h2>
    <ListComponent items={data.posts} basePath="blogs" showDates />
  </section>
  <section aria-labelledby="projects">
    <h2 id="projects">Project writeups</h2>
    <ListComponent items={data.projects} basePath="projects" />
  </section>
</div>

<style>
  header { margin-bottom: 3rem; }
  header p { margin-bottom: 0; }
  .writing { display: grid; grid-template-columns: 1fr 1.25fr 1fr; gap: 2rem; }
  h2 { margin: 0 0 1.25rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--rule-colour); }
  h2 span { font-size: 0.75rem; font-weight: normal; }
  button { padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; text-underline-offset: 0.2em; }
  button:hover { text-decoration: underline; }
  button:focus-visible { outline: 1px solid currentColor; outline-offset: 4px; }
  @media (max-width: 800px) {
    .writing { grid-template-columns: 1fr; }
  }
</style>
