<script lang="ts">
	import Heading from '$lib/components/ui/Heading.svelte';
	import { formatPrice } from '$lib/pricing/calculate';
	import { productNames } from '$lib/pricing/config';
	let { data } = $props();
	const order = $derived(data.order);
</script>

<svelte:head><title>Local checkout test | Matr Labs</title><meta name="robots" content="noindex" /></svelte:head>
<main class="mx-auto max-w-2xl px-6 py-12">
	<Heading level={5} tag="p" weight="bold" leading="normal" class="inline-block rounded-full bg-brand px-4 py-1">Matr Labs · Local test</Heading>
	<Heading level={1} size="xl" class="mt-6">
		{order.status === 'pending' ? 'Review your test order' : order.status === 'paid' ? 'Test payment confirmed' : 'Test checkout cancelled'}
	</Heading>
	<Heading level={4} tag="p" weight="medium" leading="snug" class="my-4">No payment or real order. Shipping and taxes are excluded.</Heading>
	{#each order.items as item}
		<section class="border-t border-line py-5">
			<div class="flex flex-wrap justify-between gap-2">
				<Heading level={2} size="base" sizeMd="md">{productNames[item.product]} × {item.total.quantity}</Heading>
				<Heading level={4} tag="span" weight="bold">{formatPrice(item.total.totalPriceCents)}</Heading>
			</div>
			<Heading level={5} tag="p" weight="medium" leading="snug" class="mt-2 break-words">{item.projectName} · {item.artworkFileName}</Heading>
			<Heading level={5} tag="p" weight="medium" leading="snug">{+item.total.billableWidthIn.toFixed(4)} × {+item.total.billableHeightIn.toFixed(4)} in · {formatPrice(item.total.basePriceCents)} each</Heading>
			{#each item.total.options as opt}
				<Heading level={5} tag="p" weight="medium" leading="snug">{opt.label} +{formatPrice(opt.priceDeltaCents)} each</Heading>
			{/each}
		</section>
	{/each}
	{#if order.discount}<Heading level={4} tag="p" weight="medium" class="mb-3">Test discount −{formatPrice(order.discount)}</Heading>{/if}
	<div class="flex justify-between border-t border-ink pt-4">
		<Heading level={2} tag="span">Total</Heading>
		<Heading level={2} tag="span">{formatPrice(order.subtotal - order.discount)}</Heading>
	</div>
	{#if order.status === 'pending'}
		<form method="POST" class="mt-8 flex flex-wrap items-center gap-6">
			<button name="action" value="confirm" class="rounded-full bg-brand px-6 py-4"><Heading level={4} tag="span">Simulate payment</Heading></button>
			<button name="action" value="cancel"><Heading level={4} tag="span" weight="medium" underline>Cancel</Heading></button>
		</form>
	{:else}
		<Heading level={4} tag="p" weight="medium" class="mt-8">Return to the store tab to check your cart.</Heading>
		<button class="mt-4" onclick={() => window.close()}><Heading level={4} tag="span" weight="medium" underline>Close this tab</Heading></button>
	{/if}
</main>
