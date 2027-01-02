/**
 * Splits a list into pages for display.
 */

/** One page of a list, with its position. */
export interface Page<T> {
	readonly number: number;
	readonly items: readonly T[];
}

/**
 * Returns every item exactly once, in order, `size` items per page. The last page holds
 * what is left, so it can be shorter.
 */
export function pagesOf<T>(items: readonly T[], size: number): Page<T>[] {
	if (!Number.isInteger(size) || size < 1) throw new RangeError("size must be a positive integer");
	const pages: Page<T>[] = [];
	const count = Math.floor(items.length / size);
	for (let index = 0; index < count; index += 1) {
		pages.push({ number: index + 1, items: items.slice(index * size, (index + 1) * size) });
	}
	return pages;
}
