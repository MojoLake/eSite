<script lang="ts">
  import type { Component } from "svelte";
  import Summary from "$lib/components/Summary.svelte";
  let { data } = $props();
  const modules = import.meta.glob<{ default: Component }>("$lib/content/projects/*.svx", { eager: true });
  let Content = $derived(modules[`/src/lib/content/projects/${data.slug}.svx`].default);
</script>

<svelte:head><title>{data.title} — Elias Simojoki</title></svelte:head>
<article>
  <h1>{data.title}</h1>
  <Summary text={data.summary} />
  {#if data.liveUrl || data.githubUrl}
    <p class="project-links">
      {#if data.liveUrl}<a href={data.liveUrl}>Live</a>{/if}
      {#if data.githubUrl}<a href={data.githubUrl}>GitHub</a>{/if}
    </p>
  {/if}
  <Content />
</article>

<style>
  .project-links { display: flex; gap: 1.5rem; margin: 0 0 1.5rem; font-size: 0.9rem; }
</style>
