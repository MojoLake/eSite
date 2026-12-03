<script lang="ts">
  import type { Component } from "svelte";
  import Summary from "$lib/components/Summary.svelte";
  let { data } = $props();
  const modules = import.meta.glob<{ default: Component }>("$lib/content/blogs/**/*.svx", { eager: true });
  let Content = $derived(modules[`/src/lib/content/blogs/${data.slug}.svx`].default);
</script>

<svelte:head><title>{data.title} — Elias Simojoki</title></svelte:head>
<article>
  <h1>{data.title}</h1>
  <Summary text={data.summary} />
  <Content />
</article>
