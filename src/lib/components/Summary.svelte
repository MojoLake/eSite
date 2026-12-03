<script lang="ts">
  let { text }: { text?: string } = $props();
</script>

{#if text}
  <aside class="summary" aria-label="Summary">
    <p><span class="summary-label">Summary:</span> {text}</p>
  </aside>
{/if}

<style>
  .summary {
    margin: 0 0 1.75rem;
    padding: 0.4rem 0 0.4rem 1rem;
    border-left: 2px solid var(--secondary-text-colour);
    font-size: 0.9rem;
  }
  .summary p { margin: 0; }
  .summary-label { color: var(--secondary-text-colour); }
</style>
