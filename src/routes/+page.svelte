<script lang="ts">
	import { page } from '$app/state';
	import { homeConcept } from '$lib/hero/presentation';
	import Logo from '$lib/components/ui/Logo.svelte';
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
			<h2 class="flex items-center gap-[0.25em] whitespace-nowrap text-[clamp(30px,9vw,56px)] leading-none font-bold tracking-tighter lg:text-[clamp(36px,3.8vw,60px)]">
				<Logo class="h-[0.89em] w-auto" />
				matr labs
				<span class="ml-[0.35em] border-l border-ink/50 pl-[0.85em] text-[0.39em] leading-[1.06] font-medium tracking-tight">Fine Art Printing<br />Reinvented</span>
			</h2>
			<Heading tag="p" size="md" sizeMd="lg" weight="medium" leading="snug" balance={false}>{handcraftedContent.body}</Heading>
		</div>
	{:else}
	<Heading level={3} tag="p" size="md" sizeMd="lg" weight="medium" leading="snug" balance={false} class="max-w-[900px]">
		{handcraftedContent.body}
	</Heading>
	{/if}
</Section>
<Testimonials />
