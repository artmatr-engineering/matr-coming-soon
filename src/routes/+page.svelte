<script lang="ts">
	import { page } from '$app/state';
	import { homeConcept } from '$lib/hero/presentation';
	import BrandLockup from '$lib/components/ui/BrandLockup.svelte';
	import Hero from '$lib/components/sections/Hero.svelte';
	import Heading from '$lib/components/ui/Heading.svelte';
	import Section from '$lib/components/ui/Section.svelte';
	import Testimonials from '$lib/components/sections/Testimonials.svelte';
	import { handcraftedContent, heroContent } from '$lib/content';
</script>

<Hero hero={heroContent.home} peek={heroContent.tuxedo} logos />
<Section id="handcrafted" tone="surface">
	{#if homeConcept(page.url) === 'b2'}
		<div class="grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
			<BrandLockup />
			<Heading level={4} tag="p" size="md" sizeMd="lg" weight="medium" leading="snug" balance={false}>{handcraftedContent.body}</Heading>
		</div>
	{:else}
	<Heading level={3} tag="p" size="md" sizeMd="lg" weight="medium" leading="snug" balance={false} class="max-w-[900px]">
		{handcraftedContent.body}
	</Heading>
	{/if}
</Section>
<Testimonials />
