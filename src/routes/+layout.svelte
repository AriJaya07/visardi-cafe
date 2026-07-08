<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Visardi Cafe — Brunch, Crepes & Hot Chocolate · Rock Springs, WY</title>
	<meta
		name="description"
		content="Visardi Cafe in Rock Springs, WY — cozy brunch spot for breakfast tortas, crepes, fancy hot chocolate & hibiscus agua fresca. Rated 5.0★. Dine in or take out."
	/>
	<link rel="canonical" href="https://visardicafe.com/" />

	<!-- Open Graph -->
	<meta property="og:type" content="restaurant" />
	<meta property="og:site_name" content="Visardi Cafe" />
	<meta property="og:title" content="Visardi Cafe — Brunch, Crepes & Hot Chocolate · Rock Springs, WY" />
	<meta
		property="og:description"
		content="Cozy Rock Springs brunch spot for breakfast tortas, crepes & fancy hot chocolate. Rated 5.0★."
	/>
	<meta property="og:url" content="https://visardicafe.com/" />
	<meta property="og:image" content="https://visardicafe.com/og-image.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:locale" content="en_US" />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Visardi Cafe — Brunch, Crepes & Hot Chocolate" />
	<meta
		name="twitter:description"
		content="Cozy Rock Springs brunch spot for breakfast tortas, crepes & fancy hot chocolate. Rated 5.0★."
	/>
	<meta name="twitter:image" content="https://visardicafe.com/og-image.jpg" />
</svelte:head>

{@render children()}
