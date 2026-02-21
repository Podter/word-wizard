export interface BaseLevel {
	id: number;
	name: string;
	description: string;
	type: string;
}

export interface Word {
	word: string;
	emoji: string;
}

export interface SimpleLevel extends BaseLevel {
	type: 'simple';
	sentence: string;
	words: Word[];
}

export interface MultipleSentencesLevel<T extends PropertyKey = string> extends BaseLevel {
	type: 'multiple-sentences';
	sentences: Record<T, string>;
	words: Record<T, Word[]>;
	incorrect: Record<T, string>;
}

export interface LongSentenceLevel<T extends PropertyKey = string> extends BaseLevel {
	type: 'long-sentence';
	sentence: string;
	words: Record<T, Word[]>;
	incorrect: Record<T, string>;
}

export type Level = SimpleLevel | MultipleSentencesLevel | LongSentenceLevel;
