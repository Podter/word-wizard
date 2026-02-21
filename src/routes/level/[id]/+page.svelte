<script lang="ts">
	import type { Word } from '$lib/components/game/types';
	import type { LongSentenceLevel, MultipleSentencesLevel, SimpleLevel } from '$lib/levels/types';
	import GameHeader from '$lib/components/game/game-header.svelte';
	import SentenceBoard from '$lib/components/game/sentence-board.svelte';
	import { speak } from '$lib/components/game/speak';
	import WordCardList from '$lib/components/game/word-card-list.svelte';
	import JSConfetti from 'js-confetti';
	import { onMount } from 'svelte';

	interface PageData {
		data: SimpleLevel | MultipleSentencesLevel | LongSentenceLevel;
	}

	export let data: PageData;

	const jsConfetti = new JSConfetti();
	const level = data.data;

	let initialWords: Word[] = [];
	let shuffledWords: Word[] = [];
	let draggedElement: HTMLElement | null = null;
	let startX = 0,
		startY = 0;
	let currentX = 0,
		currentY = 0;
	let initialRect: DOMRect | null = null;
	let animationFrameId: number | null = null;
	let usedWords: Set<string> = new Set();

	const STORAGE_KEY = `used-words-level-${level.id}`;

	// Dynamic slots based on level type
	let filledSlots: Record<string, Word | null> = {};
	let wordToSlotMap: Record<string, string> = {}; // Maps from wordId to slotId

	function initializeSlots() {
		filledSlots = {};
		wordToSlotMap = {};

		if (level.type === 'simple') {
			filledSlots['0'] = null;
		} else if (level.type === 'multiple-sentences') {
			Object.keys(level.sentences).forEach((key) => {
				filledSlots[key] = null;
			});
		} else if (level.type === 'long-sentence') {
			const regex = /{(\w+)}/g;
			let match;
			while ((match = regex.exec(level.sentence)) !== null) {
				filledSlots[match[1]] = null;
			}
		}
	}

	function getSlotIdsForLevel(): string[] {
		return Object.keys(filledSlots);
	}

	function getWordsForSlot(slotId: string): { word: string; emoji: string }[] {
		if (level.type === 'simple') {
			return level.words;
		} else if (level.type === 'multiple-sentences') {
			return level.words[slotId as keyof typeof level.words] || [];
		} else if (level.type === 'long-sentence') {
			return level.words[slotId] || [];
		}
		return [];
	}

	function convertLevelWordsToCards(): Word[] {
		const cards: Word[] = [];
		let cardId = 0;

		if (level.type === 'simple') {
			level.words.forEach((w) => {
				cards.push({
					id: `w${cardId++}`,
					text: w.word,
					emoji: w.emoji,
					category: undefined
				});
			});
		} else if (level.type === 'multiple-sentences') {
			Object.keys(level.words).forEach((slotKey) => {
				const wordsForSlot = level.words[slotKey as keyof typeof level.words];
				wordsForSlot.forEach((w) => {
					cards.push({
						id: `w${cardId++}`,
						text: w.word,
						emoji: w.emoji,
						category: slotKey
					});
				});
			});
		} else if (level.type === 'long-sentence') {
			Object.keys(level.words).forEach((slotKey) => {
				const wordsForSlot = level.words[slotKey];
				wordsForSlot.forEach((w) => {
					cards.push({
						id: `w${cardId++}`,
						text: w.word,
						emoji: w.emoji,
						category: slotKey
					});
				});
			});
		}

		return cards;
	}

	function shuffleWords() {
		const allCards = convertLevelWordsToCards();
		initialWords = [...allCards].sort(() => Math.random() - 0.5);
	}

	function canDropWordInSlot(word: Word, slotId: string): boolean {
		if (level.type === 'simple') {
			return true;
		} else if (level.type === 'multiple-sentences') {
			// Word's category should match the slot
			return word.category === slotId;
		} else if (level.type === 'long-sentence') {
			// Word's category should match the slot
			return word.category === slotId;
		}
		return false;
	}

	function onPointerDown(e: PointerEvent, word: Word) {
		if (draggedElement) return;

		// Mark word as used
		if (!usedWords.has(word.id)) {
			usedWords.add(word.id);
			saveUsedWords();
		}

		const target = e.currentTarget as HTMLElement;
		draggedElement = target;
		initialRect = draggedElement.getBoundingClientRect();

		// Create and insert placeholder
		const placeholder = document.createElement('div');
		placeholder.className = 'word-card-placeholder';
		placeholder.style.width = initialRect.width + 'px';
		placeholder.style.height = initialRect.height + 'px';
		draggedElement.parentNode?.insertBefore(placeholder, draggedElement.nextSibling);
		draggedElement.setAttribute('data-has-placeholder', 'true');

		startX = e.clientX;
		startY = e.clientY;
		currentX = e.clientX;
		currentY = e.clientY;

		draggedElement.classList.add('dragging');
		draggedElement.style.width = initialRect.width + 'px';

		document.body.classList.add('dragging-active');
		speak(word.text);

		animationFrameId = requestAnimationFrame(updateDragPosition);

		document.addEventListener('pointermove', onPointerMove);
		document.addEventListener('pointerup', onPointerUp);
	}

	function onPointerMove(e: PointerEvent) {
		if (!draggedElement) return;
		currentX = e.clientX;
		currentY = e.clientY;
	}

	function updateDragPosition() {
		if (!draggedElement || !initialRect) return;

		const dx = currentX - startX;
		const dy = currentY - startY;

		const x = initialRect.left + dx;
		const y = initialRect.top + dy;

		// Add slight rotation based on horizontal drag direction
		const rotation = Math.max(Math.min(dx / 30, 8), -8);
		draggedElement.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg)`;

		const zones = document.querySelectorAll('.drop-zone');
		zones.forEach((zone) => {
			const r = zone.getBoundingClientRect();
			if (currentX > r.left && currentX < r.right && currentY > r.top && currentY < r.bottom) {
				zone.classList.add('drag-over');
			} else {
				zone.classList.remove('drag-over');
			}
		});

		animationFrameId = requestAnimationFrame(updateDragPosition);
	}

	function onPointerUp(e: PointerEvent) {
		if (!draggedElement) return;

		if (animationFrameId !== null) {
			cancelAnimationFrame(animationFrameId);
		}
		document.body.classList.remove('dragging-active');

		const zones = document.querySelectorAll('.drop-zone');
		let dropped = false;

		const wordId = draggedElement.id;
		const word = shuffledWords.find((w) => w.id === wordId);

		zones.forEach((zone) => {
			const r = zone.getBoundingClientRect();
			if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) {
				const slotId = zone.id.replace('slot-', '');
				if (word && canDropWordInSlot(word, slotId)) {
					handleDrop(word, slotId);
					dropped = true;
				} else if (word && !canDropWordInSlot(word, slotId)) {
					speak(`That doesn't belong here!`);
				}
			}
			zone.classList.remove('drag-over');
		});

		if (!dropped) returnToOriginal(draggedElement);

		// Remove placeholder
		const placeholder = draggedElement?.nextElementSibling;
		if (placeholder && placeholder.classList.contains('word-card-placeholder')) {
			placeholder.remove();
		}
		draggedElement.removeAttribute('data-has-placeholder');

		draggedElement.classList.remove('dragging');
		draggedElement = null;

		document.removeEventListener('pointermove', onPointerMove);
		document.removeEventListener('pointerup', onPointerUp);
		checkWinCondition();
	}

	let lastSpeakPromise: Promise<void> = Promise.resolve();

	function handleDrop(word: Word, slotId: string) {
		// If slot already has a word, return it to the list
		if (filledSlots[slotId]) {
			const existingWord = filledSlots[slotId];
			if (existingWord) {
				shuffledWords = [...shuffledWords, existingWord];
				delete wordToSlotMap[existingWord.id];
			}
		}

		// Place new word in slot
		filledSlots[slotId] = word;
		wordToSlotMap[word.id] = slotId;
		shuffledWords = shuffledWords.filter((w) => w.id !== word.id);

		// Speak the sentence
		lastSpeakPromise = speakSentenceWithWord(slotId, word);

		if (draggedElement) {
			draggedElement.style.transform = 'none';
			draggedElement.style.position = 'static';
			draggedElement.style.width = 'auto';
		}
	}

	function speakSentenceWithWord(slotId: string, word: Word): Promise<void> {
		let sentence = '';

		if (level.type === 'simple') {
			sentence = `${level.sentence} ${word.text}`;
		} else if (level.type === 'multiple-sentences') {
			sentence = `${level.sentences[slotId as keyof typeof level.sentences]} ${word.text}`;
		} else if (level.type === 'long-sentence') {
			// For long sentences, construct the full sentence
			const parts: string[] = [];
			const regex = /{(\w+)}/g;
			let lastIndex = 0;
			let match;

			while ((match = regex.exec(level.sentence)) !== null) {
				if (match.index > lastIndex) {
					parts.push(level.sentence.substring(lastIndex, match.index));
				}
				const placeholderId = match[1];
				if (placeholderId === slotId) {
					parts.push(word.text);
				} else if (filledSlots[placeholderId]) {
					parts.push(filledSlots[placeholderId]!.text);
				} else {
					parts.push(`{${placeholderId}}`);
				}
				lastIndex = match.index + match[0].length;
			}

			if (lastIndex < level.sentence.length) {
				parts.push(level.sentence.substring(lastIndex));
			}

			sentence = parts.join('');
		}

		return speak(sentence);
	}

	function onSlotCleared(slotId: string) {
		const clearedWord = filledSlots[slotId];
		if (clearedWord) {
			shuffledWords = [...shuffledWords, clearedWord];
			filledSlots[slotId] = null;
			delete wordToSlotMap[clearedWord.id];
		}
	}

	function returnToOriginal(card: HTMLElement) {
		card.style.transform = 'none';
		card.style.position = 'static';
		card.style.width = 'auto';
	}

	async function checkWinCondition() {
		const slotIds = getSlotIdsForLevel();
		const allSlotsFilled = slotIds.every((slotId) => filledSlots[slotId] !== null);

		if (allSlotsFilled) {
			jsConfetti.addConfetti();

			// Wait for the current sentence to finish speaking
			await lastSpeakPromise;

			setTimeout(() => {
				speak('Well done!');
				setTimeout(() => {
					resetGame();
				}, 1000);
			}, 300);
		}
	}

	function resetGame() {
		initializeSlots();
		shuffledWords = initialWords;
		filledSlots = { ...filledSlots }; // Force reactivity
	}

	function saveUsedWords() {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(usedWords)));
		} catch (e) {
			console.error('Failed to save used words:', e);
		}
	}

	function loadUsedWords() {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved) {
				usedWords = new Set(JSON.parse(saved));
			}
		} catch (e) {
			console.error('Failed to load used words:', e);
		}
	}

	onMount(() => {
		loadUsedWords();
		initializeSlots();

		// Shuffle words for levels with multiple categories
		if (level.type === 'multiple-sentences' || level.type === 'long-sentence') {
			shuffleWords();
		} else {
			initialWords = convertLevelWordsToCards();
		}
		shuffledWords = initialWords;

		const preventDrag = (e: Event) => e.preventDefault();
		window.addEventListener('dragstart', preventDrag);

		return () => {
			window.removeEventListener('dragstart', preventDrag);
		};
	});
</script>

<svelte:head>
	<title>Learn English - Level {level.id}</title>
	<meta
		name="viewport"
		content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
	/>
</svelte:head>

<div class="flex h-screen flex-col bg-blue-50">
	<GameHeader onReset={resetGame} />

	<main class="flex flex-1 flex-col gap-6 overflow-hidden p-4 md:flex-row">
		<SentenceBoard {level} {filledSlots} {onSlotCleared} />
		<WordCardList words={shuffledWords} {onPointerDown} {usedWords} />
	</main>
</div>

<style>
	:global(.dragging) {
		position: fixed !important;
		top: 0 !important;
		left: 0 !important;
		margin: 0 !important;
		opacity: 0.9;
		z-index: 1000;
		box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.15);
		pointer-events: none;
	}

	:global(.dragging-active) {
		cursor: grabbing !important;
	}

	:global(.word-card-placeholder) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border: 2px dashed #cbd5e1;
		border-radius: 1rem;
		background-color: #f8fafc;
	}
</style>
