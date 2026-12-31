import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			spacing: ['section', 'container']
		},
		classGroups: {
			'font-size': [{ text: ['nav', 'hero', 'statement', 'display', 'lead', 'pitch', 'lockup', 'lockup-tag'] }]
		}
	}
});

export function cn(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}
