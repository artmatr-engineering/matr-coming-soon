import { describe, expect, it } from 'vitest';
import { calculateOrderTotal, cmToInches, tuxedoSizeError } from './calculate';
import { tuxedoPricing } from './config';

describe('Tuxedo Originals', () => {
	it.each([
		[20, 16, 32000, 36300],
		[24, 24, 53200, 59100],
		[48, 36, 139600, 149500]
	])('uses Oil Edition varnish rates for %i × %i', (w, h, base, finished) => {
		const quote = calculateOrderTotal(w, h, ['varnish'], 1, tuxedoPricing);
		expect(quote.basePriceCents).toBe(base);
		expect(quote.totalPriceCents).toBe(finished);
	});

	it('prices actual area and applies the threshold per work', () => {
		const quote = (w: number, h: number, qty = 1) =>
			calculateOrderTotal(w, h, [], qty, tuxedoPricing).totalPriceCents;
		expect(quote(5, 20)).toBe(10000);
		expect(quote(20, 20)).toBe(40000);
		expect(quote(20, 20.05)).toBe(40075);
		expect(quote(20, 16, 2)).toBe(64000);
		expect(quote(cmToInches(60.96), cmToInches(60.96))).toBe(53200);
	});

	it('checks area separately from maximum side length', () => {
		expect(tuxedoSizeError(9, 11)).toBe('minimum');
		expect(tuxedoSizeError(8, 12.5)).toBeNull();
		expect(tuxedoSizeError(cmToInches(25.4), cmToInches(25.4))).toBeNull();
		expect(tuxedoSizeError(49, 10)).toBe('maximum');
		expect(tuxedoSizeError(10, Number.NaN)).toBe('invalid');
	});
});
