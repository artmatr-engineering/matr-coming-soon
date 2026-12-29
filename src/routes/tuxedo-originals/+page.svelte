<script lang="ts">
	import Hero from '$lib/components/sections/Hero.svelte';
	import Faq from '$lib/components/sections/Faq.svelte';
	import Heading from '$lib/components/ui/Heading.svelte';
	import Section from '$lib/components/ui/Section.svelte';
	import { heroContent } from '$lib/content';
	import tuxedo from '$lib/content/tuxedo.json';

	import OrderForm from '$lib/components/sections/OrderForm.svelte';

	let { data } = $props();
	const { story } = tuxedo;
</script>

<Hero hero={heroContent.tuxedo} />

<Section tone="surface">
	<Heading level={2} tag="p" size="lg" sizeMd="xl" weight="medium" leading="snug" balance={false} class="max-w-[900px]">
		{tuxedo.intro}
	</Heading>

	<figure id="look-closer" class="mt-12 scroll-mt-28 border-t border-ink pt-6 md:mt-16">
		<Heading level={2} size="2xl" tracking="tighter" class="mb-6">{story.heading}</Heading>
		<div class="grid gap-4 md:grid-cols-5 md:gap-6">
			<div class="md:col-span-2">
				<img src={story.image} alt={story.alt} width="1000" height="1023" loading="lazy" class="w-full" />
				<Heading tag="p" size="sm" weight="medium" class="mt-2">{story.credit}</Heading>
			</div>
			<div class="grid grid-rows-[1fr_auto] md:col-span-3">
				<div class="relative aspect-[3/2] overflow-hidden md:aspect-auto">
					<img src={story.image} alt="" loading="lazy" class="absolute inset-0 h-full w-full origin-[52%_34%] scale-[2.2] object-cover object-[52%_34%]" />
				</div>
				<Heading tag="p" size="sm" weight="medium" class="mt-2">{story.detail}</Heading>
			</div>
		</div>
		<figcaption class="mt-6 max-w-2xl">
			<Heading tag="p" size="md" sizeMd="lg" leading="snug" weight="medium" balance={false}>
				{story.caption}
			</Heading>
		</figcaption>
	</figure>
</Section>

<Section id="order" tone="surface" class="border-t border-line pb-0">
	<Heading level={2} size="xl">{tuxedo.pricingLabel}</Heading>
	<Heading tag="p" size="md" sizeMd="lg" weight="medium" leading="snug" class="mt-4 max-w-3xl">{tuxedo.studioNote}</Heading>
	<OrderForm formToken={data.formToken} isTuxedo />
</Section>

<Faq faqContent={tuxedo.faq} />
