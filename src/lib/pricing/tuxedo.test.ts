import { describe, expect, it } from 'vitest';
import { calculateOrderTotal, cmToInches, exceedsMaxSide, fitToAspect, roundSize, tuxedoSizeError } from './calculate';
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
		expect(quote(8, 12.5)).toBe(10000);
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

	it('never charges less than $100 for a piece', () => {
		for (const [w, h] of [[6, 6], [6, 10], [8, 10], [10, 10]]) {
			expect(calculateOrderTotal(w, h, [], 1, tuxedoPricing).totalPriceCents).toBe(10000);
		}
		expect(calculateOrderTotal(6, 6, [], 2, tuxedoPricing).totalPriceCents).toBe(20000);
	});

	it('checks the shortest and longest side', () => {
		expect(tuxedoSizeError(5.99, 11)).toBe('minimum');
		expect(tuxedoSizeError(6, 6)).toBeNull();
		expect(tuxedoSizeError(cmToInches(25.4), cmToInches(25.4))).toBeNull();
		expect(tuxedoSizeError(49, 10)).toBe('maximum');
		expect(tuxedoSizeError(10, Number.NaN)).toBe('invalid');
	});

	it('accepts limits entered in centimeters', () => {
		expect(tuxedoSizeError(cmToInches(15.24), cmToInches(121.92))).toBeNull();
		expect(tuxedoSizeError(cmToInches(15.23), cmToInches(20))).toBe('minimum');
		expect(exceedsMaxSide(cmToInches(121.92), 10)).toBe(false);
		expect(exceedsMaxSide(cmToInches(121.93), 10)).toBe(true);
	});

	it('fits a size to the image without leaving the allowed range', () => {
		for (const aspect of [0.25, 0.5, 0.8, 1, 1.5, 2, 4]) {
			for (const width of [1, 10, 20, 48]) {
				const size = fitToAspect(width, aspect, 6);
				expect(tuxedoSizeError(roundSize(size.widthIn), roundSize(size.heightIn))).toBeNull();
				expect(size.widthIn / size.heightIn).toBeCloseTo(aspect);
			}
		}
	});
});
