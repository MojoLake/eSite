<script lang="ts">
  import ListComponent from "$lib/components/ListComponent.svelte";
  let { data } = $props();
</script>

<svelte:head><title>Projects — Elias Simojoki</title></svelte:head>
<h1>Project writeups</h1>
<ListComponent items={data.projects} basePath="projects" />
