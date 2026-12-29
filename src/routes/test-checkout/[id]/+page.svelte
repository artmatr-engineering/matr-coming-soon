<script lang="ts">
	import { formatPrice } from '$lib/pricing/calculate';
	import { productNames } from '$lib/pricing/config';
	let { data } = $props();
	const order = $derived(data.order);
</script>

<svelte:head><title>Local checkout test | Matr Labs</title><meta name="robots" content="noindex" /></svelte:head>
<main class="mx-auto max-w-2xl px-6 py-12">
	<p class="inline-block rounded-full bg-brand px-4 py-1 text-sm font-bold">Matr Labs · Local test</p>
	<h1 class="mt-6 text-xl font-bold tracking-tight">
		{order.status === 'pending' ? 'Review your test order' : order.status === 'paid' ? 'Test payment confirmed' : 'Test checkout cancelled'}
	</h1>
	<p class="my-4">No payment or real order. Shipping and taxes are excluded.</p>
	{#each order.items as item}
		<section class="border-t border-line py-5">
			<div class="flex flex-wrap justify-between gap-2 font-bold">
				<h2>{productNames[item.product]} × {item.total.quantity}</h2>
				<span>{formatPrice(item.total.totalPriceCents)}</span>
			</div>
			<p class="break-words">{item.projectName} · {item.artworkFileName}</p>
			<p>{+item.total.billableWidthIn.toFixed(4)} × {+item.total.billableHeightIn.toFixed(4)} in · {formatPrice(item.total.basePriceCents)} each</p>
			{#each item.total.options as opt}
				<p>{opt.label} +{formatPrice(opt.priceDeltaCents)} each</p>
			{/each}
		</section>
	{/each}
	{#if order.discount}<p class="mb-3">Test discount −{formatPrice(order.discount)}</p>{/if}
	<p class="flex justify-between border-t border-ink pt-4 text-lg font-bold">Total <span>{formatPrice(order.subtotal - order.discount)}</span></p>
	{#if order.status === 'pending'}
		<form method="POST" class="mt-8 flex flex-wrap items-center gap-6">
			<button name="action" value="confirm" class="rounded-full bg-brand px-6 py-4 font-semibold">Simulate payment</button>
			<button name="action" value="cancel" class="underline">Cancel</button>
		</form>
	{:else}
		<p class="mt-8">Return to the store tab to check your cart.</p>
		<button class="mt-4 underline" onclick={() => window.close()}>Close this tab</button>
	{/if}
</main>
