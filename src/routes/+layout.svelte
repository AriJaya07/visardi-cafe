<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Visardi Cafe — Brunch, Crepes & Hot Chocolate · Rock Springs, WY</title>
</svelte:head>

{@render children()}
