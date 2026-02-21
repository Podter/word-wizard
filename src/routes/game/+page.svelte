<script lang="ts">
	import { onMount } from 'svelte';

	import '@fontsource-variable/lexend';

	import type { Word } from '$lib/components/game/types';
	import GameHeader from '$lib/components/game/game-header.svelte';
	import SentenceBoard from '$lib/components/game/sentence-board.svelte';
	import { speak } from '$lib/components/game/speak';
	import SuccessOverlay from '$lib/components/game/success-overlay.svelte';
	import { words } from '$lib/components/game/types';
	import WordCardList from '$lib/components/game/word-card-list.svelte';

	let shuffledWords: Word[] = [];
	let draggedElement: HTMLElement | null = null;
	let startX = 0,
		startY = 0;
	let currentX = 0,
		currentY = 0;
	let initialRect: DOMRect | null = null;
	let animationFrameId: number | null = null;
	let showSuccess = false;

	let slotLikeWord: Word | null = null;
	let slotEatWord: Word | null = null;

	function shuffleWords() {
		shuffledWords = [...words].sort(() => Math.random() - 0.5);
	}

	function onPointerDown(e: PointerEvent, word: Word) {
		if (draggedElement) return;

		const target = e.currentTarget as HTMLElement;
		draggedElement = target;
		initialRect = draggedElement.getBoundingClientRect();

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
		draggedElement.style.transform = `translate3d(${x}px, ${y}px, 0)`;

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
		const word = words.find((w) => w.id === wordId);

		zones.forEach((zone) => {
			const r = zone.getBoundingClientRect();
			if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) {
				if (word && isValidDrop(word, zone as HTMLElement)) {
					handleDrop(word, zone as HTMLElement);
					dropped = true;
				}
			}
			zone.classList.remove('drag-over');
		});

		if (!dropped) returnToOriginal(draggedElement);

		draggedElement.classList.remove('dragging');
		draggedElement = null;

		document.removeEventListener('pointermove', onPointerMove);
		document.removeEventListener('pointerup', onPointerUp);
		checkWinCondition();
	}

	function isValidDrop(word: Word, zone: HTMLElement): boolean {
		const zoneType = zone.dataset.type;
		if (zoneType === 'food' && word.category !== 'food') {
			speak("I don't eat that!");
			return false;
		}
		return true;
	}

	function handleDrop(word: Word, zone: HTMLElement) {
		const zoneId = zone.id;

		if (zoneId === 'slot-like') {
			if (slotLikeWord) {
				shuffledWords = [...shuffledWords, slotLikeWord];
			}
			slotLikeWord = word;
			shuffledWords = shuffledWords.filter((w) => w.id !== word.id);
			speak(`I like ${word.text}`);
		} else if (zoneId === 'slot-eat') {
			if (slotEatWord) {
				shuffledWords = [...shuffledWords, slotEatWord];
			}
			slotEatWord = word;
			shuffledWords = shuffledWords.filter((w) => w.id !== word.id);
			speak(`I eat ${word.text}`);
		}

		if (draggedElement) {
			draggedElement.style.transform = 'none';
			draggedElement.style.position = 'static';
			draggedElement.style.width = 'auto';
		}
	}

	function returnToOriginal(card: HTMLElement) {
		card.style.transform = 'none';
		card.style.position = 'static';
		card.style.width = 'auto';
	}

	function checkWinCondition() {
		if (slotLikeWord && slotEatWord) {
			setTimeout(() => {
				showSuccess = true;
				speak('Well done!');
			}, 300);
		}
	}

	function resetGame() {
		slotLikeWord = null;
		slotEatWord = null;
		showSuccess = false;
		shuffleWords();
	}

	function closeOverlay() {
		showSuccess = false;
	}

	onMount(() => {
		shuffleWords();

		const preventDrag = (e: Event) => e.preventDefault();
		window.addEventListener('dragstart', preventDrag);

		return () => {
			window.removeEventListener('dragstart', preventDrag);
		};
	});
</script>

<svelte:head>
	<title>Smart English Learning Game</title>
	<meta
		name="viewport"
		content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
	/>
</svelte:head>

<div class="flex h-screen flex-col bg-blue-50">
	<GameHeader onReset={resetGame} />

	<main class="flex flex-1 flex-col gap-6 overflow-hidden p-4 md:flex-row">
		<SentenceBoard {slotLikeWord} {slotEatWord} />
		<WordCardList words={shuffledWords} {onPointerDown} />
	</main>

	{#if showSuccess}
		<SuccessOverlay onClose={closeOverlay} />
	{/if}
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
</style>
