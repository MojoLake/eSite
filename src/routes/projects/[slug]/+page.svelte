<script lang="ts">
  import type { Component } from "svelte";
  let { data } = $props();
  const modules = import.meta.glob<{ default: Component }>("$lib/content/projects/*.svx", { eager: true });
  let Content = $derived(modules[`/src/lib/content/projects/${data.slug}.svx`].default);
</script>

<svelte:head><title>{data.title} — Elias Simojoki</title></svelte:head>
<article>
  <h1>{data.title}</h1>
  {#if data.summary}<p>{data.summary}</p>{/if}
  <Content />
</article>
