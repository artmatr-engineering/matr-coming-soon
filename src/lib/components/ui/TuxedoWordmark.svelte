<script lang="ts">
	import { heroPresentation } from '$lib/hero/presentation';
	import { page } from '$app/state';

	let { name, headline = false, dark = false }: {
		name: string;
		headline?: boolean;
		dark?: boolean;
	} = $props();

	const bodoni = $derived(heroPresentation(page.url) === 'bodoni');
	const stem = $derived(headline ? 'tuxedo-originals' : 'tuxedo-original');
</script>

<img
	src={`/images/logos/${stem}${bodoni ? '' : '-gill'}.png`}
	alt={headline && bodoni ? name + '™' : name}
	width={headline ? (bodoni ? 2639 : 3057) : (bodoni ? 1606 : 2911)}
	height={bodoni ? (headline ? 333 : 222) : 376}
	class={headline ? 'block h-auto w-full' : 'inline-block h-[1.32em] w-auto align-[-0.37em]'}
	class:invert={dark}
/>{#if bodoni && !headline}<sup class="ml-0.5 text-[0.55em] leading-none">™</sup>{/if}
