import type { SimpleLevel } from './types';

export const LEVEL_2 = {
	id: 2,
	name: '🍎 Fruits',
	description: 'Learn the names of common fruits in English.',
	type: 'simple',
	sentence: 'I eat',
	words: [
		{ word: 'apple', emoji: '🍎' },
		{ word: 'banana', emoji: '🍌' },
		{ word: 'orange', emoji: '🍊' },
		{ word: 'strawberry', emoji: '🍓' },
		{ word: 'grapes', emoji: '🍇' },
		{ word: 'watermelon', emoji: '🍉' },
		{ word: 'peach', emoji: '🍑' },
		{ word: 'pear', emoji: '🍐' },
		{ word: 'pineapple', emoji: '🍍' },
		{ word: 'kiwi', emoji: '🥝' },
		{ word: 'mango', emoji: '🥭' },
		{ word: 'coconut', emoji: '🥥' },
		{ word: 'cherries', emoji: '🍒' },
		{ word: 'blueberries', emoji: '🫐' },
		{ word: 'lemon', emoji: '🍋' },
		{ word: 'avocado', emoji: '🥑' }
	]
} as const satisfies SimpleLevel;
