import type { LongSentenceLevel } from './types';

export const LEVEL_5 = {
	id: 5,
	name: '🙋‍♂️ Family and Jobs',
	description: 'Learn the names of family members and common jobs in English.',
	type: 'long-sentence',
	sentence: 'My {family} is {job}.',
	words: {
		family: [
			{ word: 'mother', emoji: '👩' },
			{ word: 'father', emoji: '👨' },
			{ word: 'sister', emoji: '👧' },
			{ word: 'brother', emoji: '👦' },
			{ word: 'grandmother', emoji: '👵' },
			{ word: 'grandfather', emoji: '👴' },
			{ word: 'aunt', emoji: '👩‍🦱' },
			{ word: 'uncle', emoji: '👨‍🦱' }
		],
		job: [
			{ word: 'teacher', emoji: '👨‍🏫' },
			{ word: 'doctor', emoji: '👨‍⚕️' },
			{ word: 'nurse', emoji: '👩‍⚕️' },
			{ word: 'chef', emoji: '👨‍🍳' },
			{ word: 'firefighter', emoji: '👨‍🚒' },
			{ word: 'police officer', emoji: '👮' },
			{ word: 'engineer', emoji: '👨‍🔧' },
			{ word: 'farmer', emoji: '👨‍🌾' }
		]
	},
	incorrect: {
		family: `That's not a family member!`,
		job: `That's not a job!`
	}
} as const satisfies LongSentenceLevel<'family' | 'job'>;
