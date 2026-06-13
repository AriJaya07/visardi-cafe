<script lang="ts">
	/** Clearly-marked placeholder. Swap `src` with a real photo later. */
	let {
		label = 'Photo',
		tone = 'linear-gradient(135deg,#c98a5b,#9c5f3a)',
		ratio = '4 / 3',
		rounded = 'var(--radius)',
		src = ''
	}: {
		label?: string;
		tone?: string;
		ratio?: string;
		rounded?: string;
		src?: string;
	} = $props();
</script>

{#if src}
	<img class="photo" style="aspect-ratio:{ratio};border-radius:{rounded}" {src} alt={label} />
{:else}
	<div
		class="photo placeholder"
		style="aspect-ratio:{ratio};border-radius:{rounded};background:{tone}"
		role="img"
		aria-label="{label} (placeholder image — replace with a real photo)"
	>
		<span class="tag">📷 {label}</span>
		<span class="hint">placeholder · swap me</span>
	</div>
{/if}

<style>
	.photo {
		width: 100%;
		object-fit: cover;
		box-shadow: var(--shadow);
	}
	.placeholder {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		color: #fff;
		text-align: center;
		padding: 1rem;
	}
	.tag {
		font-family: var(--font-display);
		font-size: 1.15rem;
		font-weight: 600;
		text-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
	}
	.hint {
		font-size: 0.7rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		opacity: 0.85;
		background: rgba(0, 0, 0, 0.22);
		padding: 0.2rem 0.6rem;
		border-radius: 999px;
	}
</style>
