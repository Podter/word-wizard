import { error } from '@sveltejs/kit';
import { LEVELS } from '$lib/levels';

import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
	return LEVELS.map(({ id }) => ({ id: id.toString() }));
};

export const load: PageLoad = ({ params: { id } }) => {
	const level = LEVELS.find((level) => level.id.toString() === id);
	if (!level) {
		error(404);
	}

	return {
		data: level
	};
};

export const prerender = true;
