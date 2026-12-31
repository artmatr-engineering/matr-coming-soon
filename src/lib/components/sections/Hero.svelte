<script lang="ts">
	import { page } from '$app/state';
	import { dev } from '$app/environment';
	import { heroPresentation, homeConcept } from '$lib/hero/presentation';
	import Logo from '$lib/components/ui/Logo.svelte';
	const concept = $derived(homeConcept(page.url));
	import Section from '$lib/components/ui/Section.svelte';
	import Heading from '$lib/components/ui/Heading.svelte';
	import TuxedoWordmark from '$lib/components/ui/TuxedoWordmark.svelte';
	import Icon from '$lib/components/ui/Icon.svelte';
	import { heroPages, heroPageIndex } from '$lib/hero/pages';
	import LazyImage from '$lib/components/ui/LazyImage.svelte';
	import { brandsContent } from '$lib/content';
	import { consentState } from '$lib/consent/consent-state.svelte';
	import { trackEvent } from '$lib/analytics/track';
	import { cn } from '$lib/cn';
	import { smoothScrollIfSamePage } from '$lib/scroll';
	import type { Snippet } from 'svelte';
	import type { HeroVariant } from '$lib/content/types';

	let {
		hero,
		peek,
		stage,
		logos = false
	}: { hero: HeroVariant; peek?: HeroVariant; stage?: Snippet; logos?: boolean } = $props();

	const carouselImages = $derived(hero.background ? [] : (hero.images ?? []));
	const headlineLines = $derived(hero.headline.split('\n'));

	const currentIndex = $derived(Math.max(0, heroPageIndex(page.url.pathname)));
	const prevPage = $derived(heroPages[(currentIndex - 1 + heroPages.length) % heroPages.length]);
	const nextPage = $derived(heroPages[(currentIndex + 1) % heroPages.length]);
	const counter = $derived(
		`${String(currentIndex + 1).padStart(2, '0')} / ${String(heroPages.length).padStart(2, '0')}`
	);

	const contentStart = $derived(headlineLines.length + 1);

	function line(step: number) {
		return `view-transition-name: hero-p${currentIndex}-${step}; view-transition-class: hero-line hero-d${step};`;
	}

	let activeIndex = $state(0);
	let readyCount = $state(0);

	$effect(() => {
		carouselImages.forEach((src) => {
			const img = new Image();
			img.src = src;
			img.decode().catch(() => {}).finally(() => (readyCount += 1));
		});
	});

	$effect(() => {
		if (!carouselImages.length || readyCount < carouselImages.length) return;
		const id = setInterval(() => {
			activeIndex = (activeIndex + 1) % carouselImages.length;
		}, 750);
		return () => clearInterval(id);
	});

	let videoSrc = $state<string>();

	$effect(() => {
		const video = hero.background?.video;
		if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			videoSrc = undefined;
			return;
		}
		const phone = window.matchMedia('(max-width: 767px)');
		const pick = () => (videoSrc = phone.matches ? (hero.background?.videoPhone ?? video) : video);
		pick();
		phone.addEventListener('change', pick);
		return () => phone.removeEventListener('change', pick);
	});

	const peekImage =$derived(peek?.background?.image ?? peek?.images?.[0]);
	const ctaInPage = $derived(hero.cta.href.startsWith('#'));
	const home = $derived(page.route.id === '/');
	const card = $derived(heroPresentation(page.url) === 'card');
	const compact = $derived(card && !(dev && ['card-bodoni', 'card-gill', 'card-modern'].includes(page.url.searchParams.get('wordmark') ?? '')));
	const tuxedo = $derived(page.route.id === '/tuxedo-originals');
	const studio = $derived(page.route.id === '/studio');
	let ctaHovered = $state(false);
	let peekLoaded = $state(false);
	const peeking = $derived(ctaHovered && !ctaInPage && !!peek);
	const nudging = $derived(ctaHovered && ctaInPage);

	function showPeek() {
		ctaHovered = true;
		if (peek && !ctaInPage) peekLoaded = true;
	}

	function hidePeek() {
		ctaHovered = false;
	}

	function onCtaClick(event: MouseEvent) {
		trackEvent('hero_cta_click', { to: hero.cta.href });
		smoothScrollIfSamePage(event, hero.cta.href);
	}
</script>

{#snippet pagerLink(target: { label: string; href: string }, direction: 'prev' | 'next')}
	<a
		href={target.href}
		aria-label={`${direction === 'prev' ? 'Previous' : 'Next'}: ${target.label}`}
		onclick={() => trackEvent('hero_pager_click', { direction, to: target.href })}
		class="group pointer-events-auto relative flex items-center"
	>
		<span
			style={`view-transition-name: hero-${direction};`}
			class="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-ink shadow-xl transition-colors duration-300 group-hover:bg-brand md:h-16 md:w-16"
		>
			<Icon
				name="arrow-right"
				class={cn(
					'h-5 w-5 transition-transform duration-300 ease-out md:h-6 md:w-6',
					direction === 'prev' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
				)}
			/>
		</span>
		<span
			class={cn(
				'pointer-events-none absolute top-1/2 mx-3 -translate-y-1/2 rounded-full bg-surface px-4 py-2 opacity-0 shadow-xl transition-[opacity,translate] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100',
				direction === 'prev' ? 'left-full -translate-x-2' : 'right-full translate-x-2'
			)}
		>
			<Heading level={6} tag="span" tone="ink" weight="semibold" balance={false} class="whitespace-nowrap">{target.label}</Heading>
		</span>
	</a>
{/snippet}

<div class={cn('relative overflow-hidden perspective-[2000px]', ctaInPage ? 'bg-surface' : 'bg-ink-strong')}>
{#if peek && !ctaInPage}
	<div
		aria-hidden="true"
		class={cn(
			'pointer-events-none absolute inset-0 origin-left bg-canvas-from transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
			peeking ? 'transform-[translateX(92%)_rotateY(82deg)]' : 'transform-[translateX(100%)_rotateY(90deg)]'
		)}
	>
		{#if peekLoaded && peekImage}
			<img
				src={peekImage}
				alt=""
				decoding="async"
				class="absolute inset-0 h-full w-full object-contain object-right pr-20 md:pr-28"
			/>
		{/if}
	</div>
{/if}

<div
	aria-hidden="true"
	class={cn(
		'pointer-events-none absolute inset-0 origin-right bg-canvas-from transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
		peeking && 'transform-[translateX(-8%)_rotateY(-8deg)]',
		nudging && '-translate-y-10'
	)}
></div>

<Section
	id="top"
	tone="ink"
	fullHeight
	contained={false}
	class={cn(
		'relative isolate justify-between overflow-hidden bg-transparent',
		(home || tuxedo) && 'min-h-svh pt-0',
		(home || tuxedo) && (consentState.dismissed ? 'pb-6 md:pb-10' : 'pb-32 md:pb-24'),
		studio && 'max-md:pt-0'
	)}
>
	{#if hero.background}
		<div aria-hidden="true" class="absolute inset-0 -z-10 overflow-hidden">
			{#if hero.background.video}
				<picture>
					{#if hero.background.imagePhone}
						<source media="(max-width: 767px)" srcset={hero.background.imagePhone} />
					{/if}
					<img
						src={hero.background.image}
						alt=""
						loading="eager"
						decoding="async"
						fetchpriority="high"
						class="absolute inset-0 h-full w-full object-cover"
					/>
				</picture>
				{#if videoSrc}
					<video
						src={videoSrc}
						autoplay
						muted
						loop
						playsinline
						class="absolute inset-0 h-full w-full object-cover"
					></video>
				{/if}
			{:else}
				<picture>
					{#if hero.background.imagePhone}
						<source media="(max-width: 767px)" srcset={hero.background.imagePhone} />
					{/if}
					<img
						src={hero.background.image}
						alt=""
						loading="eager"
						decoding="async"
						fetchpriority="high"
						class={cn('absolute inset-0 h-full w-full origin-center object-cover animate-[ken-burns_24s_ease-in-out_infinite_alternate] motion-reduce:animate-none', hero.background.cropBorder && 'scale-125')}
					/>
				</picture>
			{/if}
			<div class="absolute inset-0 bg-linear-to-t from-shade/85 via-shade/25 to-transparent"></div>
			<div class={cn('absolute inset-0 bg-linear-to-r to-transparent', home || tuxedo || studio ? 'from-shade/75 via-shade/30' : 'from-shade/55 via-shade/10')}></div>
			<div class="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-shade/60 to-transparent"></div>
		</div>
	{/if}
	<div class={cn('relative w-full flex-1', !stage && 'flex flex-col justify-end pt-32 md:pt-24')}>
		<div
			class={cn(
				'absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
				nudging && '-translate-y-10'
			)}
		>
		{#each carouselImages as src, i (src)}
			<img
				{src}
				alt=""
				loading="eager"
				decoding="async"
				fetchpriority={i === 0 ? 'high' : 'low'}
				class={cn(
					'absolute inset-0 h-full w-full object-contain object-right pr-20 mt-20 md:pr-28 md:mt-0',
					i === activeIndex ? 'opacity-100' : 'opacity-0'
				)}
			/>
		{/each}
		</div>

		{#if concept}
			{#if concept !== 'b2'}
			<div class="relative hidden px-28 pb-10 text-white md:mb-auto md:block">
				<a href={page.url.search} class="inline-flex items-center gap-[0.25em] text-[clamp(38px,4.2vw,68px)] leading-none font-bold tracking-tighter" aria-label="Matr Labs home">
					<Logo class="h-[0.89em] w-auto" />
					matr labs
					<span class="ml-[0.35em] border-l border-white/65 pl-[0.85em] text-[0.39em] leading-[1.06] font-medium tracking-tight">Fine Art Printing<br />Reinvented</span>
				</a>
			</div>
			{/if}
			<div class="@container relative px-container text-white md:px-28">
				<h1 class="pitch" class:direct={concept !== 'a'} style={line(1)}>
					{#if concept === 'a'}
						<span>What if you could turn your image into a</span>
						<strong>richly textured oil painting</strong>
						<span>as easily as ordering a print?</span>
					{:else}
						<strong>Your image.</strong>
						<strong>A richly textured oil painting.</strong>
						<span>As easy as ordering a print.</span>
					{/if}
				</h1>
				{#if concept === 'b2'}
					<p class="mt-6 mb-2 text-[clamp(16px,2cqw,22px)] font-medium tracking-tight md:mt-8">Announcing…</p>
				{/if}
				<a href={hero.cta.href} onclick={onCtaClick} class="tuxedo-link sales" class:stacked={concept === 'b2'} style={line(2)}>
					{#if concept === 'b2'}
						<img src="/images/logos/tuxedo-originals-stacked.png" width="1200" height="409" alt="Tuxedo Originals" />
					{:else}
						<img src="/images/logos/tuxedo-originals-modern.png" width="3780" height="440" alt="Tuxedo Originals" />
					{/if}
					<span class="flex shrink-0 items-center gap-2 md:gap-4">
						<span class="max-[510px]:max-w-[6em] max-[510px]:text-center">Explore and Order</span>
						<span class="tuxedo-arrow"><Icon name="arrow-right" class="size-5 md:size-6" /></span>
					</span>
				</a>
			</div>
		{:else if stage}
			{@render stage()}
		{:else}
			<div class="@container relative px-container md:px-28">
				<Heading level={1} size={logos ? 'statement' : 'hero'} leading={home || !logos ? 'none' : 'tight'} tracking="tighter" tone="surface" class={home ? 'text-[min(12cqw,7.5svh_+_2.5vw,7.5rem)]' : undefined}>
					{#if tuxedo && compact && !(dev && page.url.searchParams.get('hero') === 'c')}
						<span class="block w-[min(78cqw,60svh,34rem)]" style={line(1)}>
							<img class="block w-full invert" src="/images/logos/tuxedo-originals-stacked.png" width="1200" height="409" alt={hero.headline} />
						</span>
					{:else if tuxedo && compact}
						<span class="block max-w-[60rem]" style={line(1)}>
							<img class="block w-full" src="/images/logos/tuxedo-originals-modern.png" width="3780" height="440" alt={hero.headline} />
						</span>
					{:else if tuxedo && !card}
						<span class="block w-full max-w-[7.5em]" style={line(1)}>
							<TuxedoWordmark name={hero.headline} headline />
						</span>
					{:else}
						{#each headlineLines as text, i (i)}
							<span
								class={cn(
									'block w-fit',
									studio && i === 0 && 'mb-3 text-[clamp(1.3rem,3.4cqw,2.875rem)] leading-[1.12] font-medium tracking-tight text-balance',
									studio && i === 1 && 'text-[min(12.5cqw,8rem)] leading-none tracking-tighter',
									home && i === 0 && 'text-[0.91em] tracking-tighter',
									home && i === 1 && 'pt-[0.08em] text-[1.34em] tracking-tighter',
									home && 'leading-none'
								)}
								style={line(i + 1)}
							>{text}</span>
						{/each}
					{/if}
				</Heading>
				{#if home && compact}
					<div class="mt-4 max-w-[68rem] border-t border-white/75 pt-3 text-white md:mt-5 md:pt-4" style={line(contentStart + 2)}>
						<p class="text-[14px] leading-snug font-medium md:text-[18px]">Introducing:</p>
						<a href={hero.cta.href} onclick={onCtaClick} class="tuxedo-link">
							<img src="/images/logos/tuxedo-originals-modern.png" width="3780" height="440" alt="Tuxedo Originals" />
							<span class="flex shrink-0 items-center gap-2 md:gap-4">
								<span class="max-[510px]:max-w-[6em] max-[510px]:text-center">Explore and Order</span>
								<span class="tuxedo-arrow"><Icon name="arrow-right" class="size-5 md:size-6" /></span>
							</span>
						</a>
						<p class="mt-3 max-w-[68rem] text-[clamp(0.9375rem,2.1cqw,1.5rem)] leading-snug font-medium tracking-normal md:mt-4">{hero.description}</p>
					</div>
				{:else if home && card && hero.wordmark}
					{@const modern = dev && page.url.searchParams.get('wordmark') === 'card-modern'}
					{@const cardName = modern ? 'Tuxedo Originals' : hero.wordmark.name}
					<a
						href={hero.cta.href}
						onclick={onCtaClick}
						style={line(contentStart + 2)}
						aria-label={cardName + ' — Explore and order'}
						class="group mt-5 block max-w-[68rem] rounded-xl border border-white/55 bg-black/40 px-4 py-4 text-white backdrop-blur-sm transition-colors hover:border-brand hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:mt-7 md:px-6 md:py-5"
					>
						<span class="block text-[clamp(0.9375rem,2.1cqw,1.5rem)] leading-snug font-medium tracking-normal">{hero.description}</span>
						<span class="mt-4 flex h-px items-center before:h-px before:flex-1 before:bg-white/30 after:h-px after:flex-1 after:bg-white/30 md:mt-5">
							<span class="px-3 text-[15px] leading-none font-medium tracking-normal md:px-4 md:text-[18px]">Introducing…</span>
						</span>
						<span class="flex items-center justify-between gap-2 pt-4 md:pt-5">
							{#if modern}
								<img src="/images/logos/tuxedo-originals-modern.png" width="3780" height="440" alt={cardName} class="w-[62%] max-w-[23.625rem] min-w-0" />
							{:else if dev && page.url.searchParams.get('wordmark') === 'card-bodoni'}
								<span class="flex w-[55%] max-w-[21rem] min-w-0 items-start gap-1">
									<img src="/images/logos/tuxedo-original.png" width="1606" height="222" alt={hero.wordmark.name} class="min-w-0" />
									<span class="text-xs leading-none md:text-lg">™</span>
								</span>
							{:else}
								<img src="/images/logos/tuxedo-original-gill.png" width="2911" height="376" alt={hero.wordmark.name} class="w-[55%] max-w-[21rem] min-w-0" />
							{/if}
							<span class="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-normal md:gap-4 md:text-md">
								<span class="max-[480px]:hidden">Explore &amp; order</span>
								<span class="min-[481px]:hidden">Order</span>
								<span class="grid size-9 place-items-center rounded-full bg-brand text-ink md:size-12">
									<Icon name="arrow-right" class="size-5 transition-transform group-hover:translate-x-0.5" />
								</span>
							</span>
						</span>
					</a>
				{:else if hero.description}
					<div class={home ? 'mt-3 max-w-[68rem] border-t border-surface pt-3 md:mt-5 md:pt-5' : 'mt-6'} style={line(contentStart + 2)}>
						<Heading level={4} tag="p" size={studio || home || tuxedo ? 'base' : 'md'} sizeMd="lg" weight="medium" leading="snug" tone="surface" balance={!home} class={home ? 'text-[clamp(0.9375rem,2.2cqw,1.5rem)] md:text-[clamp(0.9375rem,2.2cqw,1.5rem)]' : 'max-w-3xl'}>
							{#if hero.lead}
								<strong class="mb-2 block font-bold">{hero.lead}</strong>
							{/if}
							{hero.description}
							{#if hero.wordmark}
								<span class="mt-2 block">
									{hero.wordmark.intro}
									<span class="inline-block whitespace-nowrap"><TuxedoWordmark name={hero.wordmark.name} />.</span>
								</span>
							{/if}
						</Heading>
					</div>
				{/if}
			</div>
		{/if}
	</div>

	<div class="pointer-events-none absolute inset-0 z-10 hidden items-center justify-between px-6 md:flex">
		{@render pagerLink(prevPage, 'prev')}
		{@render pagerLink(nextPage, 'next')}
	</div>

	<div class={cn('shrink-0 px-container md:px-28', home || tuxedo ? 'mt-3 md:mt-5' : 'mt-10 mb-12 md:mt-14')}>
		<div class={cn('relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between', home && card && 'md:hidden')}>
			{#if !home || !card}
			<div class={cn('flex flex-col items-start', home && 'w-full max-w-3xl')}>
			<a
				href={hero.cta.href}
				onmouseenter={showPeek}
				onmouseleave={hidePeek}
				onfocus={showPeek}
				onblur={hidePeek}
				onclick={onCtaClick}
				style={line(contentStart)}
				class={cn('group inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 text-ink shadow-xl transition-colors duration-300 hover:bg-brand-accent md:px-10 md:py-5', home && 'max-sm:px-5')}
			>
				<Heading level={4} tag="span" size={home ? "base" : "md"} sizeMd="lg" weight="semibold" tone="ink">{hero.cta.label}</Heading>
				<Icon
					name="arrow-right"
					class={cn(
						'h-5 w-5 shrink-0 transition-transform duration-300 ease-out',
						ctaInPage ? 'rotate-90 group-hover:translate-y-1' : 'group-hover:translate-x-1'
					)}
				/>
			</a>
			</div>
			{/if}
			<div style={line(contentStart + 1)} class={cn('flex w-full items-center justify-between gap-3 md:w-auto md:justify-start', home && 'md:absolute md:top-6 md:right-0')}>
				<a
					href={prevPage.href}
					aria-label={`Previous: ${prevPage.label}`}
					onclick={() => trackEvent('hero_pager_click', { direction: 'prev', to: prevPage.href })}
					class="flex min-w-0 items-center gap-2 md:hidden"
				>
					<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-ink shadow-xl transition-colors duration-300 active:bg-brand">
						<Icon name="arrow-right" class="h-5 w-5 rotate-180" />
					</span>
					<Heading level={6} tag="span" tone="surface" weight="semibold" balance={false} class="truncate">{prevPage.shortLabel ?? prevPage.label}</Heading>
				</a>
				<Heading level={6} tag="span" tone="muted" tracking="wide" uppercase class="shrink-0">{counter}</Heading>
				<a
					href={nextPage.href}
					aria-label={`Next: ${nextPage.label}`}
					onclick={() => trackEvent('hero_pager_click', { direction: 'next', to: nextPage.href })}
					class="flex min-w-0 items-center justify-end gap-2 md:hidden"
				>
					<Heading level={6} tag="span" tone="surface" weight="semibold" balance={false} class="truncate">{nextPage.shortLabel ?? nextPage.label}</Heading>
					<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-ink shadow-xl transition-colors duration-300 active:bg-brand">
						<Icon name="arrow-right" class="h-5 w-5" />
					</span>
				</a>
			</div>
		</div>

		{#if logos}
			<div
				style={line(contentStart + 3)}
				class="mt-6 grid grid-cols-4 items-center justify-items-center gap-x-6 gap-y-4 md:mt-10 md:flex md:justify-between md:gap-x-6"
			>
				{#each brandsContent.items as brand (brand.src)}
					<div class="flex h-4 min-w-0 items-center justify-center md:h-5">
						<LazyImage
							src={brand.src}
							alt={brand.name}
							class="h-full w-auto max-w-full shrink-0 object-contain object-center opacity-50 brightness-0 invert transition-opacity hover:opacity-100"
						/>
					</div>
				{/each}
			</div>
		{/if}

	</div>
</Section>
</div>

<style>
	.pitch {
		font-size: min(4.6cqw, 4.7svh, 3rem);
		font-weight: 500;
		line-height: 1.12;
		letter-spacing: -0.045em;
		text-wrap: balance;
	}
	.pitch strong {
		display: block;
		margin: 0.1em 0;
		font-size: min(8.6cqw, 10svh, 7rem);
		font-weight: 700;
		letter-spacing: -0.065em;
		line-height: 1;
	}
	.pitch.direct strong { font-size: min(7.9cqw, 9svh, 6.5rem); margin: 0; }
	.pitch.direct span { display: block; margin-top: 0.4em; }
	@media (max-width: 767px) {
		.pitch { font-size: clamp(20px, 6cqw, 32px); }
		.pitch strong, .pitch.direct strong { font-size: min(12cqw, 7svh, 64px); }
		.pitch strong { margin: 0.2em 0; }
	}
	.tuxedo-link.sales {
		margin-top: clamp(20px, 4svh, 42px);
		border-color: transparent;
		background: linear-gradient(white, white) right center / 0% 100% no-repeat var(--color-brand);
		color: var(--color-ink);
	}
	.sales img { filter: brightness(0); }
	.tuxedo-link.sales.stacked {
		margin-top: 0;
		width: min(100%, 27rem);
		padding: 1rem 1.25rem;
	}
	.tuxedo-link.stacked img { width: min(48%, 10.25rem); }
	.sales .tuxedo-arrow { background: var(--color-ink); color: var(--color-brand); }
	.tuxedo-link.sales:is(:hover, :focus-visible) { background-size: 100% 100%; border-color: white; }
	.tuxedo-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: min(100%, 36rem);
		gap: clamp(8px, 2cqw, 24px);
		margin-top: 0.55rem;
		padding: clamp(9px, 1.2cqw, 14px) clamp(10px, 1.6cqw, 20px);
		border: 1px solid #ffffffa6;
		border-radius: 0.6rem;
		background: linear-gradient(var(--color-brand), var(--color-brand)) right center / 0% 100% no-repeat #0006;
		font-size: clamp(12px, 2.3cqw, 15px);
		font-weight: 600;
		line-height: 1.15;
		transition: background-size 420ms cubic-bezier(.22,1,.36,1), border-color 200ms, color 150ms 35ms;
	}
	.tuxedo-link img {
		min-width: 0;
		width: min(59%, 19.5rem);
		transition: filter 150ms 120ms;
	}
	.tuxedo-arrow {
		display: grid;
		place-items: center;
		width: clamp(32px, 6cqw, 46px);
		aspect-ratio: 1;
		border-radius: 50%;
		background: var(--color-brand);
		color: var(--color-ink);
		transition: transform 300ms, background 180ms, color 180ms;
	}
	.tuxedo-link:is(:hover, :focus-visible) {
		background-size: 100% 100%;
		border-color: var(--color-brand);
		color: var(--color-ink);
	}
	.tuxedo-link:is(:hover, :focus-visible) img { filter: brightness(0); }
	.tuxedo-link:is(:hover, :focus-visible) .tuxedo-arrow {
		background: var(--color-ink);
		color: var(--color-brand);
		transform: rotate(-45deg) scale(1.08);
	}
	@media (prefers-reduced-motion: reduce) {
		.tuxedo-link, .tuxedo-link img, .tuxedo-arrow { transition: none; }
	}
</style>
