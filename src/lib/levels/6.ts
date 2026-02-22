import type { LongSentenceLevel } from './types';

export const LEVEL_6 = {
	id: 6,
	name: '🏫 Places and Transportations',
	description: 'Learn the names of common places and transportation methods in English.',
	type: 'long-sentence',
	sentence: 'I go to {place} by {transportation}.',
	words: {
		place: [
			{ word: 'school', emoji: '🏫' },
			{ word: 'park', emoji: '🏞️' },
			{ word: 'restaurant', emoji: '🍽️' },
			{ word: 'hospital', emoji: '🏥' },
			{ word: 'library', emoji: '📚' },
			{ word: 'bank', emoji: '🏦' },
			{ word: 'museum', emoji: '🏛️' },
			{ word: 'cinema', emoji: '🎬' },
			{ word: 'supermarket', emoji: '🛒' },
			{ word: 'hotel', emoji: '🏨' }
		],
		transportation: [
			{ word: 'car', emoji: '🚗' },
			{ word: 'bus', emoji: '🚌' },
			{ word: 'train', emoji: '🚂' },
			{ word: 'bicycle', emoji: '🚴' },
			{ word: 'motorcycle', emoji: '🏍️' },
			{ word: 'airplane', emoji: '✈️' },
			{ word: 'boat', emoji: '⛵' },
			{ word: 'subway', emoji: '🚇' },
			{ word: 'taxi', emoji: '🚕' },
			{ word: 'scooter', emoji: '🛴' },
			{ word: 'truck', emoji: '🚚' },
			{ word: 'helicopter', emoji: '🚁' }
		]
	},
	incorrect: {
		place: `That's not a place!`,
		transportation: `I can't go there by {place}!`
	}
} as const satisfies LongSentenceLevel<'place' | 'transportation'>;
