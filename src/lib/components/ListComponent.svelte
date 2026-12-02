<script lang="ts">
  type Item = { slug: string; title: string; date?: string };
  let { items, basePath, showCount = -1, showDates = false }: {
    items: Item[];
    basePath: string;
    itemType?: string;
    showCount?: number;
    showDates?: boolean;
  } = $props();
  let displayItems = $derived(showCount === -1 ? items : items.slice(0, showCount));
</script>

<ul class="post-list">
  {#each displayItems as item}
    <li>
      {#if showDates && item.date}
        <time datetime={item.date}>{item.date.slice(0, 10)}</time>
      {/if}
      <a href={`/${basePath}/${item.slug}`}>{item.title}</a>
    </li>
  {/each}
</ul>

<style>
  .post-list { list-style: none; padding: 0; margin: 0; }
  li + li { margin-top: 1rem; }
  time { display: block; font-size: 0.75rem; margin-bottom: 0.15rem; }
</style>
