/** Svelte action: adds `.visible` when the element scrolls into view. */
export function reveal(node: HTMLElement, delay = 0) {
	node.classList.add('reveal');
	if (delay) node.style.transitionDelay = `${delay}ms`;

	if (typeof IntersectionObserver === 'undefined') {
		node.classList.add('visible');
		return {};
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.classList.add('visible');
					observer.unobserve(node);
				}
			}
		},
		{ threshold: 0.15 }
	);

	observer.observe(node);
	return {
		destroy() {
			observer.disconnect();
		}
	};
}
