<script lang="ts">
	import Heading from '$lib/components/ui/Heading.svelte';
	import { formatPrice } from '$lib/pricing/calculate';
	import { tuxedoPricing } from '$lib/pricing/config';
	import tuxedo from '$lib/content/tuxedo.json';

	const { areaLabel, priceLabel, firstArea, nextArea, restArea, flatPrice, ratePrice, note } = tuxedo.priceTable;
	const zones = tuxedoPricing.zones;

	const rows = zones.map((zone, i) => {
		if (i === 0) {
			return {
				area: firstArea.replace('{area}', String(zone.upToSqIn)),
				price: flatPrice.replace('{price}', formatPrice(tuxedoPricing.minPrice * 100).replace('.00', ''))
			};
		}
		const previous = zones[i - 1].upToSqIn;
		return {
			area: Number.isFinite(zone.upToSqIn)
				? nextArea.replace('{area}', String(zone.upToSqIn - previous))
				: restArea.replace('{area}', String(previous)),
			price: ratePrice.replace('{price}', formatPrice(zone.ratePerSqIn * 100))
		};
	});
</script>

<table class="w-full border-collapse">
	<thead>
		<tr class="border-b-2 border-ink">
			<th scope="col" class="py-2 pr-4 text-left"><Heading level={5} tag="span" tone="muted">{areaLabel}</Heading></th>
			<th scope="col" class="py-2 text-right"><Heading level={5} tag="span" tone="muted">{priceLabel}</Heading></th>
		</tr>
	</thead>
	<tbody>
		{#each rows as row (row.area)}
			<tr class="border-b border-line">
				<th scope="row" class="py-3 pr-4 text-left"><Heading level={5} tag="span" sizeMd="base" weight="medium">{row.area}</Heading></th>
				<td class="py-3 text-right"><Heading level={5} tag="span" sizeMd="base">{row.price}</Heading></td>
			</tr>
		{/each}
	</tbody>
</table>
<Heading level={6} tag="p" tone="muted" class="mt-3">{note}</Heading>
