<script lang="ts">
	import Hero from '$lib/components/sections/Hero.svelte';
	import ArtistClients from '$lib/components/sections/ArtistClients.svelte';
	import Gallery from '$lib/components/sections/Gallery.svelte';
	import Section from '$lib/components/ui/Section.svelte';
	import Heading from '$lib/components/ui/Heading.svelte';
	import studio from '$lib/content/studio.json';
	import { heroContent } from '$lib/content';
</script>

<Hero hero={heroContent.studio} peek={heroContent.contact} />
<Section tone="surface" class="border-b border-line">
	<div class="grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-16">
		<Heading level={2} size="lg" sizeMd="xl" leading="tight" tracking="tighter">
			{studio.heading}
		</Heading>
		<div class="max-w-[44rem] space-y-4">
			{#each studio.paragraphs as paragraph}
				<Heading level={4} tag="p" size="base" sizeMd="md" leading="snug" weight="medium" balance={false}>
					{paragraph}
				</Heading>
			{/each}
		</div>
	</div>
</Section>
<ArtistClients />
<Gallery />
