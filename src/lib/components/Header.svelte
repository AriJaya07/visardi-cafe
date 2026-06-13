<script lang="ts">
	import { cafe } from '$lib/data';

	let open = $state(false);
	let scrolled = $state(false);

	const links = [
		{ href: '#menu', label: 'Menu' },
		{ href: '#about', label: 'About' },
		{ href: '#visit', label: 'Visit' }
	];

	function onScroll() {
		scrolled = window.scrollY > 12;
	}
</script>

<svelte:window on:scroll={onScroll} />

<header class:scrolled>
	<div class="container bar">
		<a class="logo" href="#top" onclick={() => (open = false)}>
			<span class="mark">V</span>
			<span class="word">Visardi<span class="cafe">Cafe</span></span>
		</a>

		<nav class="desktop" aria-label="Primary">
			{#each links as l}
				<a href={l.href}>{l.label}</a>
			{/each}
			<a class="btn btn-primary call" href={cafe.phoneHref}>Call / Order</a>
		</nav>

		<button
			class="toggle"
			aria-label="Toggle menu"
			aria-expanded={open}
			onclick={() => (open = !open)}
		>
			<span class:open></span>
		</button>
	</div>

	{#if open}
		<nav class="mobile" aria-label="Mobile">
			{#each links as l}
				<a href={l.href} onclick={() => (open = false)}>{l.label}</a>
			{/each}
			<a class="btn btn-primary" href={cafe.phoneHref} onclick={() => (open = false)}>
				Call {cafe.phone}
			</a>
		</nav>
	{/if}
</header>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 50;
		background: color-mix(in srgb, var(--cream) 86%, transparent);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid transparent;
		transition: border-color 0.25s ease, box-shadow 0.25s ease;
	}
	header.scrolled {
		border-bottom-color: var(--line);
		box-shadow: 0 6px 24px -20px rgba(58, 42, 34, 0.6);
	}
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 72px;
	}
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		text-decoration: none;
		font-family: var(--font-display);
	}
	.mark {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border-radius: 12px;
		background: var(--hibiscus);
		color: #fff;
		font-weight: 700;
		font-size: 1.3rem;
	}
	.word {
		font-size: 1.4rem;
		font-weight: 600;
		color: var(--coffee);
	}
	.cafe {
		color: var(--terracotta-deep);
		margin-left: 0.25rem;
	}
	nav.desktop {
		display: flex;
		align-items: center;
		gap: 1.6rem;
	}
	nav.desktop a {
		text-decoration: none;
		font-weight: 700;
		color: var(--coffee);
	}
	nav.desktop a:not(.call):hover {
		color: var(--hibiscus);
	}
	.call {
		padding: 0.6rem 1.2rem;
	}
	.toggle {
		display: none;
		width: 44px;
		height: 44px;
		border: 1px solid var(--line);
		border-radius: 12px;
		background: transparent;
		cursor: pointer;
		position: relative;
	}
	.toggle span,
	.toggle span::before,
	.toggle span::after {
		content: '';
		position: absolute;
		left: 50%;
		width: 20px;
		height: 2px;
		background: var(--coffee);
		transform: translateX(-50%);
		transition: transform 0.2s ease, opacity 0.2s ease;
	}
	.toggle span {
		top: 50%;
		margin-top: -1px;
	}
	.toggle span::before {
		top: -6px;
	}
	.toggle span::after {
		top: 6px;
	}
	.toggle span.open {
		background: transparent;
	}
	.toggle span.open::before {
		transform: translateX(-50%) translateY(6px) rotate(45deg);
	}
	.toggle span.open::after {
		transform: translateX(-50%) translateY(-6px) rotate(-45deg);
	}
	nav.mobile {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: 0.5rem 22px 1.2rem;
		border-top: 1px solid var(--line);
	}
	nav.mobile a:not(.btn) {
		text-decoration: none;
		font-weight: 700;
		padding: 0.7rem 0.2rem;
		color: var(--coffee);
		border-bottom: 1px solid var(--line);
	}
	nav.mobile .btn {
		margin-top: 0.5rem;
		justify-content: center;
	}

	@media (max-width: 760px) {
		nav.desktop {
			display: none;
		}
		.toggle {
			display: block;
		}
	}
</style>
