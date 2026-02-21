<script lang="ts">
	import type { Word } from './types';

	export let words: Word[];
	export let onPointerDown: (e: PointerEvent, word: Word) => void;
	export let usedWords: Set<string> = new Set();
</script>

<aside class="flex w-full flex-col gap-4 rounded-3xl bg-blue-100/50 p-6 md:w-80">
	<h2 class="mb-2 border-b border-blue-200 pb-2 text-lg font-bold text-blue-800">Word Cards</h2>
	<div id="card-container" class="grid grid-cols-2 gap-4 overflow-y-auto pr-2 md:grid-cols-1">
		{#each words as word (word.id)}
			<div
				id={word.id}
				class="word-card flex items-center gap-3 rounded-2xl border-2 border-transparent bg-white p-4 shadow-md hover:border-blue-300"
				class:used={usedWords.has(word.id)}
				role="button"
				tabindex="0"
				on:pointerdown={(e) => onPointerDown(e, word)}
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
</aside>

<style>
	h2 {
		pointer-events: none;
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
