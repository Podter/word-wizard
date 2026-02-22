import type { MultipleSentencesLevel } from './types';

export const LEVEL_3 = {
	id: 3,
	name: '🐶 Foods and Animals',
	description: 'Learn the names of common foods and animals in English.',
	type: 'multiple-sentences',
	sentences: {
		animal: 'I see',
		food: 'I eat'
	},
	words: {
		animal: [
			{ word: 'cat', emoji: '🐱' },
			{ word: 'dog', emoji: '🐶' },
			{ word: 'bird', emoji: '🐦' },
			{ word: 'fish', emoji: '🐟' },
			{ word: 'elephant', emoji: '🐘' },
			{ word: 'lion', emoji: '🦁' },
			{ word: 'tiger', emoji: '🐯' },
			{ word: 'bear', emoji: '🐻' },
			{ word: 'panda', emoji: '🐼' },
			{ word: 'monkey', emoji: '🐵' },
			{ word: 'rabbit', emoji: '🐰' },
			{ word: 'fox', emoji: '🦊' },
			{ word: 'wolf', emoji: '🐺' },
			{ word: 'cow', emoji: '🐄' },
			{ word: 'pig', emoji: '🐷' },
			{ word: 'horse', emoji: '🐴' },
			{ word: 'sheep', emoji: '🐑' },
			{ word: 'goat', emoji: '🐐' },
			{ word: 'duck', emoji: '🦆' },
			{ word: 'penguin', emoji: '🐧' },
			{ word: 'owl', emoji: '🦉' },
			{ word: 'snake', emoji: '🐍' },
			{ word: 'turtle', emoji: '🐢' },
			{ word: 'frog', emoji: '🐸' },
			{ word: 'butterfly', emoji: '🦋' },
			{ word: 'bee', emoji: '🐝' },
			{ word: 'spider', emoji: '🕷️' },
			{ word: 'scorpion', emoji: '🦂' },
			{ word: 'crab', emoji: '🦀' },
			{ word: 'octopus', emoji: '🐙' },
			{ word: 'squid', emoji: '🦑' },
			{ word: 'whale', emoji: '🐋' },
			{ word: 'dolphin', emoji: '🐬' },
			{ word: 'shark', emoji: '🦈' }
		],
		food: [
			{ word: 'bread', emoji: '🍞' },
			{ word: 'pizza', emoji: '🍕' },
			{ word: 'hamburger', emoji: '🍔' },
			{ word: 'hot dog', emoji: '🌭' },
			{ word: 'chicken', emoji: '🍗' },
			{ word: 'meat', emoji: '🍖' },
			{ word: 'bacon', emoji: '🥓' },
			{ word: 'egg', emoji: '🥚' },
			{ word: 'cheese', emoji: '🧀' },
			{ word: 'ice cream', emoji: '🍦' },
			{ word: 'cake', emoji: '🎂' },
			{ word: 'cookie', emoji: '🍪' },
			{ word: 'donut', emoji: '🍩' },
			{ word: 'candy', emoji: '🍬' },
			{ word: 'chocolate', emoji: '🍫' },
			{ word: 'popcorn', emoji: '🍿' },
			{ word: 'rice', emoji: '🍚' },
			{ word: 'noodles', emoji: '🍜' },
			{ word: 'sushi', emoji: '🍣' },
			{ word: 'salad', emoji: '🥗' },
			{ word: 'sandwich', emoji: '🥪' },
			{ word: 'taco', emoji: '🌮' },
			{ word: 'burrito', emoji: '🌯' }
		]
	},
	incorrect: {
		animal: `That's not an animal!`,
		food: `I don't eat {animal}!`
	}
} as const satisfies MultipleSentencesLevel<'animal' | 'food'>;
