import { describe, expect, it } from 'vitest';
import { calculateOrderTotal, cmToInches, tuxedoSizeError } from './calculate';
import { tuxedoPricing } from './config';

describe('Tuxedo Originals', () => {
	it.each([
		[20, 16, 28400, 32700],
		[24, 24, 46400, 52300],
		[48, 36, 127000, 136900]
	])('uses Oil Edition varnish rates for %i × %i', (w, h, base, finished) => {
		const quote = calculateOrderTotal(w, h, ['varnish'], 1, tuxedoPricing);
		expect(quote.basePriceCents).toBe(base);
		expect(quote.totalPriceCents).toBe(finished);
	});

	it('prices actual area and applies both thresholds per work', () => {
		const quote = (w: number, h: number, qty = 1) =>
			calculateOrderTotal(w, h, [], qty, tuxedoPricing).totalPriceCents;
		expect(quote(5, 20)).toBe(10000);
		expect(quote(10, 10.1)).toBe(10100);
		expect(quote(10, 29.9)).toBe(27000);
		expect(quote(10, 30)).toBe(27000);
		expect(quote(10, 30.1)).toBe(27100);
		expect(quote(20, 20)).toBe(34000);
		expect(quote(20, 16, 2)).toBe(56800);
		expect(quote(cmToInches(60.96), cmToInches(60.96))).toBe(46400);
	});

	it('rounds up each work before multiplying, even for fractions of a cent', () => {
		expect(calculateOrderTotal(12, 12, [], 2, tuxedoPricing).totalPriceCents).toBe(27600);
		expect(calculateOrderTotal(10, 10.0001, [], 1, tuxedoPricing).totalPriceCents).toBe(10100);
	});

	it('checks area separately from maximum side length', () => {
		expect(tuxedoSizeError(9, 11)).toBe('minimum');
		expect(tuxedoSizeError(8, 12.5)).toBeNull();
		expect(tuxedoSizeError(cmToInches(25.4), cmToInches(25.4))).toBeNull();
		expect(tuxedoSizeError(49, 10)).toBe('maximum');
		expect(tuxedoSizeError(10, Number.NaN)).toBe('invalid');
	});
});
