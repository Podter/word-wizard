export interface Word {
	id: string;
	text: string;
	emoji: string;
	category: 'food' | 'animal';
}

export const words: Word[] = [
	{ id: 'w1', text: 'apple', emoji: '🍎', category: 'food' },
	{ id: 'w2', text: 'pizza', emoji: '🍕', category: 'food' },
	{ id: 'w3', text: 'orange', emoji: '🍊', category: 'food' },
	{ id: 'w4', text: 'cats', emoji: '🐱', category: 'animal' },
	{ id: 'w5', text: 'dogs', emoji: '🐶', category: 'animal' },
	{ id: 'w6', text: 'banana', emoji: '🍌', category: 'food' },
	{ id: 'w7', text: 'burger', emoji: '🍔', category: 'food' },
	{ id: 'w8', text: 'birds', emoji: '🐦', category: 'animal' }
];
