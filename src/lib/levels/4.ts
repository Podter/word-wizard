import type { MultipleSentencesLevel } from './types';

export const LEVEL_4 = {
	id: 4,
	name: 'Objects and Feelings',
	type: 'multiple-sentences',
	sentences: {
		object: 'I have',
		feeling: 'I am'
	},
	words: {
		object: [
			{ word: 'book', emoji: '📖' },
			{ word: 'pen', emoji: '🖊️' },
			{ word: 'phone', emoji: '📱' },
			{ word: 'cup', emoji: '🍵' },
			{ word: 'table', emoji: '🪑' },
			{ word: 'car', emoji: '🚗' },
			{ word: 'house', emoji: '🏠' },
			{ word: 'computer', emoji: '💻' },
			{ word: 'watch', emoji: '⌚' },
			{ word: 'bag', emoji: '👜' },
			{ word: 'lamp', emoji: '💡' },
			{ word: 'key', emoji: '🔑' },
			{ word: 'bottle', emoji: '🍾' },
			{ word: 'ball', emoji: '⚽' },
			{ word: 'guitar', emoji: '🎸' },
			{ word: 'piano', emoji: '🎹' },
			{ word: 'camera', emoji: '📷' },
			{ word: 'clock', emoji: '⏰' },
			{ word: 'umbrella', emoji: '☂️' },
			{ word: 'glasses', emoji: '👓' },
			{ word: 'watch', emoji: '⌚' }
		],
		feeling: [
			{ word: 'happy', emoji: '😊' },
			{ word: 'sad', emoji: '😢' },
			{ word: 'tired', emoji: '😴' },
			{ word: 'hungry', emoji: '🤤' },
			{ word: 'excited', emoji: '🤩' },
			{ word: 'angry', emoji: '😠' },
			{ word: 'scared', emoji: '😨' },
			{ word: 'surprised', emoji: '😲' },
			{ word: 'worried', emoji: '😟' },
			{ word: 'bored', emoji: '😑' },
			{ word: 'sick', emoji: '🤒' },
			{ word: 'confused', emoji: '😕' },
			{ word: 'proud', emoji: '😌' },
			{ word: 'nervous', emoji: '😰' },
			{ word: 'sleepy', emoji: '🥱' }
		]
	}
} as const satisfies MultipleSentencesLevel<'object' | 'feeling'>;
