<script lang="ts">
	import Heading from './Heading.svelte';
	import { roundSize } from '$lib/pricing/calculate';

	let {
		label,
		convertUnits = false,
		width = $bindable(''),
		height = $bindable(''),
		unit = $bindable('in')
	}: { label?: string; convertUnits?: boolean; width?: string; height?: string; unit?: 'cm' | 'in' } = $props();

	interface Entry {
		unit: 'cm' | 'in';
		width: string;
		height: string;
	}

	let conversion: { from: Entry; to: Entry } | null = null;

	function convertTo(u: 'cm' | 'in') {
		const current: Entry = { unit, width: String(width ?? ''), height: String(height ?? '') };
		const untouched = conversion?.to.width === current.width && conversion.to.height === current.height;
		if (conversion && conversion.from.unit === u && untouched) {
			({ width, height } = conversion.from);
			conversion = null;
			return;
		}
		const factor = u === 'cm' ? 2.54 : 1 / 2.54;
		const convert = (value: string) => (value === '' ? '' : String(roundSize(Number(value) * factor)));
		conversion = { from: current, to: { unit: u, width: convert(current.width), height: convert(current.height) } };
		({ width, height } = conversion.to);
	}

	function setUnit(u: 'cm' | 'in') {
		if (unit === u) return;
		if (convertUnits) convertTo(u);
		unit = u;
	}

	function tidy(value: string) {
		return String(value ?? '') === '' ? '' : String(roundSize(Number(value)));
	}

	function onkeydown(e: KeyboardEvent) {
		if (!e.ctrlKey && !e.metaKey && ['e', 'E', '+', '-'].includes(e.key)) e.preventDefault();
	}

	function onwheel(e: WheelEvent) {
		(e.currentTarget as HTMLInputElement).blur();
	}

	const fieldClass =
		'w-full min-w-0 border-b-2 border-ink bg-transparent px-0 py-2.5 text-base font-medium text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-brand [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none';
</script>

<div>
	{#if label}
		<Heading level={5} tag="p" eyebrow class="mb-1.5">{label}</Heading>
	{/if}
	<div class="flex items-end gap-3">
		<input
			type="number"
			min="0"
			inputmode="decimal"
			placeholder="W"
			aria-label="Width"
			step="any"
			bind:value={width}
			{onkeydown}
			{onwheel}
			onblur={() => (width = tidy(width))}
			class={fieldClass}
		/>
		<Heading level={5} tag="span" weight="normal" tone="faint" leading="normal" class="shrink-0 pb-2.5">×</Heading>
		<input
			type="number"
			min="0"
			inputmode="decimal"
			placeholder="H"
			aria-label="Height"
			step="any"
			bind:value={height}
			{onkeydown}
			{onwheel}
			onblur={() => (height = tidy(height))}
			class={fieldClass}
		/>

		<div class="relative flex shrink-0 rounded-full border-2 border-ink p-1" role="group" aria-label="Unit">
			<div
				class="absolute inset-y-1 left-1 w-10 rounded-full bg-ink transition-transform duration-200 ease-out"
				style="transform: translateX({unit === 'in' ? '0' : '100%'})"
			></div>
			{#each ['in', 'cm'] as const as u}
				<button
					type="button"
					onclick={() => setUnit(u)}
					aria-pressed={unit === u}
					class="relative z-10 w-10 py-1.5 transition-colors {unit === u
						? 'text-surface'
						: 'text-ink hover:text-ink-muted'}"
				>
					<Heading level={5} tag="span" weight="medium" leading="normal" align="center" class="block">{u}</Heading>
				</button>
			{/each}
		</div>
	</div>
</div>
