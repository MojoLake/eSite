<script lang="ts">
  import ListComponent from "$lib/components/ListComponent.svelte";
  let { data } = $props();
</script>

<svelte:head><title>Blog index — Elias Simojoki</title></svelte:head>
<h1>Blog index</h1>
<div class="categories">
  {#each data.categories as category, i}
    <section aria-labelledby={`category-${i}`}>
      <h2 id={`category-${i}`}>{category.title}</h2>
      <ListComponent items={category.posts} basePath="blogs" showDates />
    </section>
  {/each}
</div>

<style>
  .categories { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3rem 2rem; margin-top: 2rem; }
  h2 { margin: 0 0 1.25rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--rule-colour); }
  @media (max-width: 1000px) { .categories { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 600px) { .categories { grid-template-columns: 1fr; } }
</style>
