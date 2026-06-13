<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import Photo from '$lib/components/Photo.svelte';
	import { reveal } from '$lib/reveal';
	import { cafe, signatures, menu, reviews, hours } from '$lib/data';
</script>

<div id="top"></div>
<Header />

<main>
	<!-- HERO -->
	<section class="hero">
		<div class="container hero-grid">
			<div class="hero-copy" use:reveal>
				<span class="badge">★ {cafe.rating} · {cafe.reviewCount} reviews</span>
				<h1>Brunch, crepes & the best hot chocolate in Rock Springs.</h1>
				<p class="lede">
					A cozy neighborhood café with a Latin touch — handmade food, warm
					welcomes, and a few things worth driving across town for.
				</p>
				<div class="hero-cta">
					<a class="btn btn-primary" href="#menu">View Menu</a>
					<a class="btn btn-ghost" href={cafe.mapsHref} target="_blank" rel="noopener">
						Get Directions
					</a>
				</div>
			</div>
			<div class="hero-photo" use:reveal={120}>
				<Photo
					label="Signature plate"
					tone="linear-gradient(135deg,#d98c55,#7a4327)"
					ratio="4 / 5"
					rounded="var(--radius-lg)"
				/>
			</div>
		</div>
	</section>

	<!-- QUICK INFO BAR -->
	<div class="quickbar">
		<div class="container quick-grid">
			<span>🕘 Open daily from 9:00 AM</span>
			<span>🍽️ Dine-in · Takeout · Delivery</span>
			<a href={cafe.phoneHref}>📞 {cafe.phone}</a>
		</div>
	</div>

	<!-- SIGNATURE ITEMS -->
	<section class="section">
		<div class="container">
			<div class="head" use:reveal>
				<p class="eyebrow">Crowd favorites</p>
				<h2>The things people come back for</h2>
			</div>
			<div class="sig-grid">
				{#each signatures as item, i}
					<article class="card" use:reveal={i * 90}>
						<Photo label={item.name} tone={item.tone} ratio="4 / 3" />
						<div class="card-body">
							<h3>{item.name}</h3>
							<p>{item.desc}</p>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- MENU -->
	<section id="menu" class="section menu">
		<div class="container">
			<div class="head" use:reveal>
				<p class="eyebrow">{cafe.priceRange} per person</p>
				<h2>The Menu</h2>
			</div>
			<div class="menu-grid">
				{#each menu as cat, i}
					<div class="menu-cat" use:reveal={i * 80}>
						<h3>{cat.title}</h3>
						<ul>
							{#each cat.items as it}
								<li>
									<div class="item-row">
										<span class="item-name">{it.name}</span>
										<span class="dots" aria-hidden="true"></span>
										<span class="price">{it.price}</span>
									</div>
									<p class="item-desc">{it.desc}</p>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
			<p class="menu-note">Menu is a sample — share your full list to publish exact items & prices.</p>
		</div>
	</section>

	<!-- ABOUT -->
	<section id="about" class="section about">
		<div class="container about-grid">
			<div class="about-photo" use:reveal>
				<Photo
					label="Behind the counter"
					tone="linear-gradient(135deg,#9c6b4a,#5a3826)"
					ratio="1 / 1"
					rounded="var(--radius-lg)"
				/>
			</div>
			<div class="about-copy" use:reveal={120}>
				<p class="eyebrow">Our story</p>
				<h2>A little place where the people make the food.</h2>
				<p>
					Visardi Cafe started as a dream of bringing warm, handmade brunch — with
					a Latin touch — to {cafe.city}. From the breakfast Torta to the fancy hot
					chocolate, everything is made with care, served by people who are glad
					you came in.
				</p>
				<p>
					Pull up a chair, order a hibiscus agua fresca, and stay a while. That's
					the whole idea.
				</p>
			</div>
		</div>
	</section>

	<!-- REVIEWS -->
	<section class="section reviews">
		<div class="container">
			<div class="head" use:reveal>
				<p class="eyebrow">★ {cafe.rating} from {cafe.reviewCount} reviews</p>
				<h2>What guests are saying</h2>
			</div>
			<div class="review-grid">
				{#each reviews as r, i}
					<figure class="review" use:reveal={i * 90}>
						<div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
						<blockquote>{r.quote}</blockquote>
						<figcaption>— {r.author}</figcaption>
					</figure>
				{/each}
			</div>
		</div>
	</section>

	<!-- VISIT -->
	<section id="visit" class="section visit">
		<div class="container visit-grid">
			<div class="visit-info" use:reveal>
				<p class="eyebrow">Come say hi</p>
				<h2>Visit Visardi Cafe</h2>
				<p class="addr">{cafe.address}</p>
				<p>
					<a class="link" href={cafe.phoneHref}>{cafe.phone}</a> ·
					<a class="link" href={cafe.facebook} target="_blank" rel="noopener">Facebook</a>
				</p>
				<div class="cta-row">
					<a class="btn btn-primary" href={cafe.mapsHref} target="_blank" rel="noopener">
						Get Directions
					</a>
					<a class="btn btn-ghost" href={cafe.phoneHref}>Call to Order</a>
				</div>

				<table class="hours">
					<tbody>
						{#each hours as h}
							<tr>
								<th scope="row">{h.day}</th>
								<td>{h.hours}</td>
							</tr>
						{/each}
					</tbody>
				</table>
				<p class="hours-note">Hours shown are estimates — confirm exact times before publishing.</p>
			</div>
			<div class="map-wrap" use:reveal={120}>
				<iframe
					title="Map to Visardi Cafe"
					src={cafe.mapEmbed}
					loading="lazy"
					referrerpolicy="no-referrer-when-downgrade"
					allowfullscreen
				></iframe>
			</div>
		</div>
	</section>
</main>

<!-- FOOTER -->
<footer>
	<div class="container foot-grid">
		<div>
			<a class="logo" href="#top">
				<span class="mark">V</span><span class="word">Visardi Cafe</span>
			</a>
			<p class="muted">{cafe.address}</p>
			<p class="muted">{cafe.city}</p>
		</div>
		<div>
			<h4>Hours</h4>
			<p class="muted">Open daily from 9:00 AM</p>
			<p class="muted">Dine-in · Takeout · Delivery</p>
		</div>
		<div>
			<h4>Connect</h4>
			<p><a href={cafe.phoneHref}>{cafe.phone}</a></p>
			<p><a href={cafe.facebook} target="_blank" rel="noopener">Facebook</a></p>
			<p><a href={cafe.mapsHref} target="_blank" rel="noopener">Directions</a></p>
		</div>
	</div>
	<div class="container copyright">
		© {cafe.name} · {cafe.city}. All rights reserved.
	</div>
</footer>

<style>
	/* HERO */
	.hero {
		background:
			radial-gradient(900px 500px at 85% -10%, var(--cream-deep), transparent),
			var(--cream);
		padding-block: clamp(40px, 7vw, 80px);
	}
	.hero-grid {
		display: grid;
		grid-template-columns: 1.1fr 0.9fr;
		gap: clamp(24px, 5vw, 60px);
		align-items: center;
	}
	.badge {
		display: inline-block;
		background: #fff;
		border: 1px solid var(--line);
		color: var(--coffee);
		font-weight: 800;
		font-size: 0.85rem;
		padding: 0.4rem 0.9rem;
		border-radius: 999px;
		margin-bottom: 1rem;
		box-shadow: var(--shadow);
	}
	.lede {
		font-size: 1.2rem;
		color: var(--coffee-soft);
		max-width: 46ch;
	}
	.hero-cta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: 1.6rem;
	}

	/* QUICK BAR */
	.quickbar {
		background: var(--coffee);
		color: var(--cream);
	}
	.quick-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem 2rem;
		justify-content: center;
		padding-block: 0.9rem;
		font-weight: 700;
		font-size: 0.96rem;
	}
	.quick-grid a {
		text-decoration: none;
		color: var(--gold);
	}

	.head {
		max-width: 620px;
		margin-bottom: 2.4rem;
	}

	/* SIGNATURE */
	.sig-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.4rem;
	}
	.card {
		background: #fff;
		border: 1px solid var(--line);
		border-radius: var(--radius-lg);
		overflow: hidden;
		box-shadow: var(--shadow);
	}
	.card-body {
		padding: 1.1rem 1.2rem 1.3rem;
	}
	.card-body h3 {
		margin-bottom: 0.3rem;
	}
	.card-body p {
		margin: 0;
		color: var(--coffee-soft);
		font-size: 0.95rem;
	}

	/* MENU */
	.menu {
		background: var(--cream-deep);
	}
	.menu-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2rem 3rem;
	}
	.menu-cat h3 {
		color: var(--terracotta-deep);
		border-bottom: 2px solid var(--line);
		padding-bottom: 0.5rem;
		margin-bottom: 0.9rem;
	}
	.menu-cat ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.item-row {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
	}
	.item-name {
		font-weight: 800;
	}
	.dots {
		flex: 1;
		border-bottom: 2px dotted var(--line);
		transform: translateY(-3px);
	}
	.price {
		font-weight: 800;
		color: var(--hibiscus);
	}
	.item-desc {
		margin: 0.2rem 0 0;
		color: var(--coffee-soft);
		font-size: 0.92rem;
	}
	.menu-note {
		margin-top: 2rem;
		text-align: center;
		color: var(--coffee-soft);
		font-size: 0.9rem;
		font-style: italic;
	}

	/* ABOUT */
	.about-grid {
		display: grid;
		grid-template-columns: 0.85fr 1.15fr;
		gap: clamp(24px, 5vw, 60px);
		align-items: center;
	}

	/* REVIEWS */
	.reviews {
		background: var(--coffee);
		color: var(--cream);
	}
	.reviews .eyebrow {
		color: var(--gold);
	}
	.review-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.4rem;
	}
	.review {
		margin: 0;
		background: rgba(255, 255, 255, 0.06);
		border: 1px solid rgba(255, 255, 255, 0.14);
		border-radius: var(--radius);
		padding: 1.6rem;
	}
	.stars {
		color: var(--gold);
		letter-spacing: 0.15em;
		margin-bottom: 0.6rem;
	}
	.review blockquote {
		margin: 0 0 0.8rem;
		font-family: var(--font-display);
		font-size: 1.25rem;
		line-height: 1.35;
	}
	.review figcaption {
		color: rgba(251, 246, 238, 0.7);
		font-size: 0.9rem;
		font-weight: 700;
	}

	/* VISIT */
	.visit-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(24px, 5vw, 56px);
		align-items: start;
	}
	.addr {
		font-size: 1.15rem;
		font-weight: 700;
		margin-bottom: 0.3rem;
	}
	.link {
		color: var(--hibiscus);
		font-weight: 800;
		text-decoration: none;
	}
	.link:hover {
		text-decoration: underline;
	}
	.cta-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin: 1.2rem 0 1.8rem;
	}
	.hours {
		width: 100%;
		border-collapse: collapse;
		max-width: 380px;
	}
	.hours th,
	.hours td {
		text-align: left;
		padding: 0.5rem 0;
		border-bottom: 1px solid var(--line);
		font-weight: 600;
	}
	.hours th {
		color: var(--coffee);
	}
	.hours td {
		text-align: right;
		color: var(--coffee-soft);
	}
	.hours-note {
		margin-top: 0.8rem;
		font-size: 0.82rem;
		font-style: italic;
		color: var(--coffee-soft);
	}
	.map-wrap {
		border-radius: var(--radius-lg);
		overflow: hidden;
		box-shadow: var(--shadow);
		border: 1px solid var(--line);
	}
	.map-wrap iframe {
		width: 100%;
		height: 100%;
		min-height: 420px;
		border: 0;
		display: block;
	}

	/* FOOTER */
	footer {
		background: #2c1f19;
		color: var(--cream);
		padding-top: 3rem;
	}
	.foot-grid {
		display: grid;
		grid-template-columns: 1.3fr 1fr 1fr;
		gap: 2rem;
		padding-bottom: 2rem;
	}
	footer h4 {
		font-family: var(--font-body);
		text-transform: uppercase;
		letter-spacing: 0.12em;
		font-size: 0.8rem;
		color: var(--gold);
		margin: 0 0 0.8rem;
	}
	footer .muted {
		color: rgba(251, 246, 238, 0.7);
		margin: 0 0 0.4rem;
	}
	footer a {
		color: var(--cream);
		text-decoration: none;
	}
	footer a:hover {
		color: var(--gold);
	}
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		text-decoration: none;
		margin-bottom: 0.8rem;
	}
	.logo .mark {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		border-radius: 10px;
		background: var(--hibiscus);
		color: #fff;
		font-family: var(--font-display);
		font-weight: 700;
	}
	.logo .word {
		font-family: var(--font-display);
		font-size: 1.25rem;
	}
	.copyright {
		border-top: 1px solid rgba(255, 255, 255, 0.12);
		padding-block: 1.4rem;
		font-size: 0.85rem;
		color: rgba(251, 246, 238, 0.6);
	}

	/* RESPONSIVE */
	@media (max-width: 980px) {
		.sig-grid {
			grid-template-columns: repeat(2, 1fr);
		}
		.review-grid {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 760px) {
		.hero-grid,
		.about-grid,
		.visit-grid {
			grid-template-columns: 1fr;
		}
		.hero-photo {
			order: -1;
		}
		.menu-grid {
			grid-template-columns: 1fr;
		}
		.foot-grid {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 520px) {
		.sig-grid {
			grid-template-columns: 1fr;
		}
		.foot-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
