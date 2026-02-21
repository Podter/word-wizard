<script lang="ts">
	import type { Word } from '$lib/components/game/types';
	import GameHeader from '$lib/components/game/game-header.svelte';
	import SentenceBoard from '$lib/components/game/sentence-board.svelte';
	import { speak } from '$lib/components/game/speak';
	import WordCardList from '$lib/components/game/word-card-list.svelte';
	import { CONFETTI_COLORS, jsConfetti } from '$lib/confetti';
	import { onMount } from 'svelte';

	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();

	const level = $derived(data.data);
	const STORAGE_KEY = $derived(`used-words-level-${level.id}`);

	// Reactive state
	let initialWords: Word[] = $state([]);
	let shuffledWords: Word[] = $state([]);
	let filledSlots: Record<string, Word | null> = $state({});
	let wordToSlotMap: Record<string, string> = $state({});
	let usedWords: Set<string> = $state(new Set());

	// Drag state (not bound to UI — plain variables)
	let draggedElement: HTMLElement | null = null;
	let startX = 0;
	let startY = 0;
	let currentX = 0;
	let currentY = 0;
	let initialRect: DOMRect | null = null;
	let animationFrameId: number | null = null;
	let lastSpeakPromise: Promise<void> = Promise.resolve();

	function initializeSlots() {
		filledSlots = {};
		wordToSlotMap = {};

		if (level.type === 'multiple-sentences') {
			for (const key of Object.keys(level.sentences)) {
				filledSlots[key] = null;
			}
		} else if (level.type === 'long-sentence') {
			const regex = /{(\w+)}/g;
			let match;
			while ((match = regex.exec(level.sentence)) !== null) {
				filledSlots[match[1]] = null;
			}
		} else {
			filledSlots['0'] = null;
		}
	}

	function getSlotIds(): string[] {
		return Object.keys(filledSlots);
	}

	function convertLevelWordsToCards(): Word[] {
		const cards: Word[] = [];
		let cardId = 0;

		if (level.type === 'simple') {
			for (const w of level.words) {
				cards.push({ id: `w${cardId++}`, text: w.word, emoji: w.emoji, category: undefined });
			}
		} else {
			// 'multiple-sentences' and 'long-sentence' both have Record<string, Word[]>
			const wordMap = level.words as Record<string, { word: string; emoji: string }[]>;
			for (const slotKey of Object.keys(wordMap)) {
				for (const w of wordMap[slotKey]) {
					cards.push({ id: `w${cardId++}`, text: w.word, emoji: w.emoji, category: slotKey });
				}
			}
		}

		return cards;
	}

	function shuffleWords() {
		const allCards = convertLevelWordsToCards();
		initialWords = [...allCards].sort(() => Math.random() - 0.5);
	}

	function canDropWordInSlot(word: Word, slotId: string): boolean {
		if (level.type === 'simple') return true;
		return word.category === slotId;
	}

	function onPointerDown(e: PointerEvent, word: Word) {
		if (draggedElement) return;

		const target = e.currentTarget as HTMLElement;
		draggedElement = target;
		initialRect = draggedElement.getBoundingClientRect();

		const placeholder = document.createElement('div');
		placeholder.className = 'word-card-placeholder';
		placeholder.style.width = `${initialRect.width}px`;
		placeholder.style.height = `${initialRect.height}px`;
		draggedElement.parentNode?.insertBefore(placeholder, draggedElement.nextSibling);
		draggedElement.setAttribute('data-has-placeholder', 'true');

		startX = e.clientX;
		startY = e.clientY;
		currentX = e.clientX;
		currentY = e.clientY;

		draggedElement.classList.add('dragging');
		draggedElement.style.width = `${initialRect.width}px`;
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
		const rotation = Math.max(Math.min(dx / 30, 8), -8);
		draggedElement.style.transform = `translate3d(${initialRect.left + dx}px, ${initialRect.top + dy}px, 0) rotate(${rotation}deg)`;

		for (const zone of document.querySelectorAll('.drop-zone')) {
			const r = zone.getBoundingClientRect();
			const isOver =
				currentX > r.left && currentX < r.right && currentY > r.top && currentY < r.bottom;
			zone.classList.toggle('drag-over', isOver);
		}

		animationFrameId = requestAnimationFrame(updateDragPosition);
	}

	function onPointerUp(e: PointerEvent) {
		if (!draggedElement) return;

		if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
		document.body.classList.remove('dragging-active');

		let dropped = false;
		/* eslint-disable @typescript-eslint/no-non-null-assertion */
		const word = shuffledWords.find((w) => w.id === draggedElement!.id);

		for (const zone of document.querySelectorAll('.drop-zone')) {
			const r = zone.getBoundingClientRect();
			if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) {
				const slotId = zone.id.replace('slot-', '');
				if (word && canDropWordInSlot(word, slotId)) {
					handleDrop(word, slotId);
					dropped = true;
				} else if (word) {
					let feedback = `That doesn't belong here!`;
					if (level.type !== 'simple') {
						const template = level.incorrect[slotId as keyof typeof level.incorrect] as string;
						if (template) {
							feedback = template.replace(/\{[^}]+\}/g, word.text);
						}
					}
					speak(feedback);
				}
			}
			zone.classList.remove('drag-over');
		}

		if (!dropped) returnToOriginal(draggedElement);

		const placeholder = draggedElement.nextElementSibling;
		if (placeholder?.classList.contains('word-card-placeholder')) placeholder.remove();
		draggedElement.removeAttribute('data-has-placeholder');
		draggedElement.classList.remove('dragging');
		draggedElement = null;

		document.removeEventListener('pointermove', onPointerMove);
		document.removeEventListener('pointerup', onPointerUp);
		checkWinCondition();
	}

	function handleDrop(word: Word, slotId: string) {
		const existingWord = filledSlots[slotId];
		if (existingWord) {
			shuffledWords = [...shuffledWords, existingWord];
			delete wordToSlotMap[existingWord.id];
		}

		filledSlots[slotId] = word;
		wordToSlotMap[word.id] = slotId;
		shuffledWords = shuffledWords.filter((w) => w.id !== word.id);

		if (!usedWords.has(word.id)) {
			usedWords = new Set([...usedWords, word.id]);
			saveUsedWords();
		}

		lastSpeakPromise = speakSentenceWithWord(slotId, word);

		if (draggedElement) {
			draggedElement.style.transform = 'none';
			draggedElement.style.position = 'static';
			draggedElement.style.width = 'auto';
		}
	}

	function speakSentenceWithWord(slotId: string, word: Word): Promise<void> {
		if (level.type === 'simple') {
			return speak(`${level.sentence} ${word.text}`);
		}

		if (level.type === 'multiple-sentences') {
			const sentence = level.sentences[slotId as keyof typeof level.sentences];
			return speak(`${sentence} ${word.text}`);
		}

		// long-sentence: reconstruct the full sentence with current slot values
		const parts: string[] = [];
		const regex = /{(\w+)}/g;
		let lastIndex = 0;
		let match;

		while ((match = regex.exec(level.sentence)) !== null) {
			if (match.index > lastIndex) parts.push(level.sentence.substring(lastIndex, match.index));
			const id = match[1];
			parts.push(id === slotId ? word.text : (filledSlots[id]?.text ?? `{${id}}`));
			lastIndex = match.index + match[0].length;
		}

		if (lastIndex < level.sentence.length) parts.push(level.sentence.substring(lastIndex));

		return speak(parts.join(''));
	}

	function onSlotCleared(slotId: string) {
		const clearedWord = filledSlots[slotId];
		if (!clearedWord) return;

		shuffledWords = [...shuffledWords, clearedWord];
		filledSlots[slotId] = null;
		delete wordToSlotMap[clearedWord.id];
	}

	function returnToOriginal(card: HTMLElement) {
		card.style.transform = 'none';
		card.style.position = 'static';
		card.style.width = 'auto';
	}

	async function checkWinCondition() {
		const allSlotsFilled = getSlotIds().every((id) => filledSlots[id] !== null);
		if (!allSlotsFilled) return;

		Promise.all([
			$jsConfetti.addConfetti({
				emojis: initialWords.map(({ emoji }) => emoji)
			}),
			$jsConfetti.addConfetti({
				confettiColors: CONFETTI_COLORS
			})
		]);
		await lastSpeakPromise;

		setTimeout(() => {
			speak('Well done!');
			setTimeout(resetGame, 1000);
		}, 300);
	}

	function resetGame() {
		initializeSlots();
		shuffledWords = initialWords;
	}

	function saveUsedWords() {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify([...usedWords]));
		} catch (e) {
			console.error('Failed to save used words:', e);
		}
	}

	function loadUsedWords() {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved) usedWords = new Set(JSON.parse(saved));
		} catch (e) {
			console.error('Failed to load used words:', e);
		}
	}

	onMount(() => {
		loadUsedWords();
		initializeSlots();

		if (level.type === 'multiple-sentences' || level.type === 'long-sentence') {
			shuffleWords();
		} else {
			initialWords = convertLevelWordsToCards();
		}
		shuffledWords = initialWords;

		const preventDrag = (e: Event) => e.preventDefault();
		window.addEventListener('dragstart', preventDrag);
		return () => window.removeEventListener('dragstart', preventDrag);
	});
</script>

<svelte:head>
	<title>WordWizard - Level {level.id}</title>
	<meta
		name="description"
		content="Practice your vocabulary by dragging words into the correct slots to form sentences."
	/>
	<meta
		name="viewport"
		content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
	/>
</svelte:head>

<div class="flex h-screen flex-col bg-blue-50">
	<GameHeader levelName={level.name} levelId={`${level.id}`} onReset={resetGame} />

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
