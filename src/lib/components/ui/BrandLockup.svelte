<script lang="ts">
	import Heading, { type HeadingTag } from './Heading.svelte';
	import Logo from './Logo.svelte';
	import { cn } from '$lib/cn';

	let { tag = 'h2', class: className }: { tag?: HeadingTag; class?: string } = $props();
</script>

<Heading level={2} {tag} size="lockup" weight="bold" leading="none" tracking="tighter" balance={false} class={cn('flex items-center gap-[0.25em] whitespace-nowrap', className)}>
	<Logo class="h-[0.89em] w-auto" />
	matr labs
	<Heading level={6} tag="span" size="lockup-tag" weight="medium" balance={false} class="ml-[0.35em] border-l border-current/60 pl-[0.85em]">Fine Art Printing<br />Reinvented</Heading>
</Heading>
