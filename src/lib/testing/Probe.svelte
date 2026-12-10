<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { fade } from 'svelte/transition';

	let { onoutroend }: { onoutroend?: () => void } = $props();
	let open = $state(true);
</script>

<p>{page.url.pathname}</p>
<button type="button" onclick={() => (open = !open)}>{open ? 'Hide' : 'Show'}</button>
<button type="button" onclick={() => goto('/next')}>Go</button>
{#if open}
	<p transition:fade={{ duration: 150 }} {onoutroend}>Panel</p>
{/if}
