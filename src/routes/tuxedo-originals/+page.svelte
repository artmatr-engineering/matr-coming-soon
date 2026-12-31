<script lang="ts">
	import { page } from '$app/state';
	import { heroPresentation } from '$lib/hero/presentation';
	import Hero from '$lib/components/sections/Hero.svelte';
	import Faq from '$lib/components/sections/Faq.svelte';
	import Heading from '$lib/components/ui/Heading.svelte';
	import TuxedoWordmark from '$lib/components/ui/TuxedoWordmark.svelte';
	import Section from '$lib/components/ui/Section.svelte';
	import { heroContent } from '$lib/content';
	import tuxedo from '$lib/content/tuxedo.json';

	import OrderForm from '$lib/components/sections/OrderForm.svelte';
	import TuxedoPriceTable from '$lib/components/sections/TuxedoPriceTable.svelte';

	let { data } = $props();
	const { story } = tuxedo;
</script>

<Hero hero={heroContent.tuxedo} />

<Section tone="surface">
	<div class="max-w-[900px] space-y-5 md:space-y-7">
		<Heading level={2} >
			{tuxedo.intro.opening}
		</Heading>
		<Heading level={4} tag="p" size="md" sizeMd="lg" weight="medium" leading="snug" balance={false}>
			{tuxedo.intro.body}
		</Heading>
		<Heading level={4} tag="p" size="md" sizeMd="lg" weight="medium" leading="snug">
			{#if heroPresentation(page.url) === 'card'}
				{tuxedo.intro.closing} Tuxedo Original.
			{:else}
				{tuxedo.intro.closing}
				<span class="inline-block whitespace-nowrap"><TuxedoWordmark name="Tuxedo Original" dark />.</span>
			{/if}
		</Heading>
	</div>

	<figure id="look-closer" class="mt-12 scroll-mt-28 border-t border-ink pt-6 md:mt-16">
		<Heading level={2} size="2xl" tracking="tighter" class="mb-6">{story.heading}</Heading>
		<div class="grid gap-4 md:grid-cols-5 md:gap-6">
			<div class="md:col-span-2">
				<img src={story.image} alt={story.alt} width="1200" height="1600" loading="lazy" class="w-full" />
				<Heading level={5} tag="p" size="sm" weight="medium" class="mt-2">{story.credit}</Heading>
			</div>
			<div class="grid grid-rows-[1fr_auto] md:col-span-3">
				<div class="relative aspect-[3/4] overflow-hidden md:aspect-auto">
					<img src={story.detailImage} alt={story.detailAlt} width="1800" height="2400" loading="lazy" class="absolute inset-0 h-full w-full object-cover object-[50%_28%]" />
				</div>
				<Heading level={5} tag="p" size="sm" weight="medium" class="mt-2">{story.detail}</Heading>
			</div>
		</div>
		<figcaption class="mt-6 max-w-2xl">
			<Heading level={4} tag="p" size="md" sizeMd="lg" leading="snug" weight="medium" balance={false}>
				{story.caption}
			</Heading>
		</figcaption>
	</figure>
</Section>

<Section id="order" tone="surface" class="border-t border-line pb-0">
	<Heading level={2} size="xl">{tuxedo.pricingLabel}</Heading>
	<Heading level={4} tag="p" size="md" sizeMd="lg" weight="medium" leading="snug" class="mt-4 max-w-3xl">{tuxedo.studioNote}</Heading>
	<OrderForm formToken={data.formToken} isTuxedo />
</Section>

{#snippet priceTable()}
	<TuxedoPriceTable />
{/snippet}

<Faq faqContent={tuxedo.faq} first={{ question: tuxedo.priceTable.heading, answer: priceTable }} />
