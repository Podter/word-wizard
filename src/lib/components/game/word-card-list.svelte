<script lang="ts">
	import type { Word } from './types';

	interface Props {
		words: Word[];
		onPointerDown: (e: PointerEvent, word: Word) => void;
		usedWords?: Set<string>;
	}

	const { words, onPointerDown, usedWords = new Set() }: Props = $props();

	/* eslint-disable @typescript-eslint/no-non-null-assertion */
	let scrollContainer: HTMLDivElement = $state(null!);
	let canScrollUp = $state(false);
	let canScrollDown = $state(true);

	function updateScrollButtons() {
		canScrollUp = scrollContainer.scrollTop > 0;
		canScrollDown =
			scrollContainer.scrollTop < scrollContainer.scrollHeight - scrollContainer.clientHeight;
	}

	function scrollUp() {
		scrollContainer.scrollBy({ top: -150, behavior: 'smooth' });
	}

	function scrollDown() {
		scrollContainer.scrollBy({ top: 150, behavior: 'smooth' });
	}
</script>

<aside class="flex w-full flex-col gap-4 rounded-3xl bg-blue-100/50 p-6 md:w-80">
	<h2 class="mb-2 border-b border-blue-200 pb-2 text-lg font-bold text-blue-800">Word Cards</h2>

	<div class="scroll-controls">
		<button
			class="scroll-button"
			class:disabled={!canScrollUp}
			onclick={scrollUp}
			disabled={!canScrollUp}
			aria-label="Scroll up"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="24"
				height="24"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="3"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<polyline points="18 15 12 9 6 15"></polyline>
			</svg>
		</button>

		<div
			bind:this={scrollContainer}
			onscroll={updateScrollButtons}
			id="card-container"
			class="grid grid-cols-2 gap-4 overflow-y-auto pr-2 md:grid-cols-1"
		>
			{#each words as word (word.id)}
				<div
					id={word.id}
					class="word-card flex items-center gap-3 rounded-2xl border-2 border-transparent bg-white p-4 shadow-md hover:border-blue-300"
					class:used={usedWords.has(word.id)}
					role="button"
					tabindex="0"
					onpointerdown={(e) => onPointerDown(e, word)}
					data-text={word.text}
					data-category={word.category}
				>
					<span class="text-3xl">{word.emoji}</span>
					<span class="text-xl font-bold text-slate-700">{word.text}</span>
					{#if usedWords.has(word.id)}
						<span class="ml-auto text-lg">✓</span>
					{/if}
				</div>
			{/each}
		</div>

		<button
			class="scroll-button"
			class:disabled={!canScrollDown}
			onclick={scrollDown}
			disabled={!canScrollDown}
			aria-label="Scroll down"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="24"
				height="24"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="3"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<polyline points="6 9 12 15 18 9"></polyline>
			</svg>
		</button>
	</div>
</aside>

<style>
	h2 {
		pointer-events: none;
	}

	.scroll-controls {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		flex: 1;
		min-height: 0;
	}

	.scroll-button {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		padding: 0.75rem;
		background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
		border: none;
		border-radius: 1rem;
		color: white;
		cursor: pointer;
		transition: all 0.2s;
		box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);
		touch-action: manipulation;
		min-height: 48px;
	}

	.scroll-button:hover:not(.disabled) {
		background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
		box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
		transform: translateY(-1px);
	}

	.scroll-button:active:not(.disabled) {
		transform: translateY(0);
		box-shadow: 0 2px 6px rgba(59, 130, 246, 0.3);
	}

	.scroll-button.disabled {
		background: #e2e8f0;
		color: #94a3b8;
		cursor: not-allowed;
		box-shadow: none;
	}

	#card-container {
		flex: 1;
		overflow-y: auto;
		overflow-x: hidden;
		-webkit-overflow-scrolling: touch;
		scrollbar-width: thick;
		scrollbar-color: #3b82f6 #dbeafe;
	}

	/* Custom scrollbar for WebKit browsers (Safari, Chrome) */
	#card-container::-webkit-scrollbar {
		width: 16px;
	}

	#card-container::-webkit-scrollbar-track {
		background: #dbeafe;
		border-radius: 8px;
		margin: 4px 0;
	}

	#card-container::-webkit-scrollbar-thumb {
		background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
		border-radius: 8px;
		border: 3px solid #dbeafe;
		min-height: 40px;
	}

	#card-container::-webkit-scrollbar-thumb:hover {
		background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
	}

	#card-container::-webkit-scrollbar-thumb:active {
		background: #1d4ed8;
	}

	.word-card {
		cursor: grab;
		user-select: none;
		-webkit-user-select: none;
		touch-action: none;
		transition:
			border-color 0.2s,
			background-color 0.2s;
		pointer-events: auto;
		will-change: transform;
	}

	.word-card:active {
		cursor: grabbing;
	}

	.word-card.used {
		background-color: #dcfce7;
		border-color: #22c55e;
	}

	.word-card.used span:last-child {
		color: #16a34a;
		font-weight: bold;
	}
</style>
