<script lang="ts">
	import type { Word } from './types';

	export let slotLikeWord: Word | null;
	export let slotEatWord: Word | null;
</script>

<section
	class="flex flex-1 flex-col justify-center gap-12 rounded-3xl border-4 border-blue-100 bg-white p-8 shadow-sm"
>
	<div class="sentence flex flex-wrap items-center text-3xl font-bold text-slate-700 md:text-5xl">
		<span>I like</span>
		<div id="slot-like" class="drop-zone" class:filled={slotLikeWord} data-type="any">
			{#if slotLikeWord}
				<div class="word-card-slot">
					<span class="text-3xl">{slotLikeWord.emoji}</span>
					<span class="text-xl font-bold text-slate-700">{slotLikeWord.text}</span>
				</div>
			{/if}
		</div>
	</div>

	<div class="sentence flex flex-wrap items-center text-3xl font-bold text-slate-700 md:text-5xl">
		<span>I eat</span>
		<div id="slot-eat" class="drop-zone" class:filled={slotEatWord} data-type="food">
			{#if slotEatWord}
				<div class="word-card-slot">
					<span class="text-3xl">{slotEatWord.emoji}</span>
					<span class="text-xl font-bold text-slate-700">{slotEatWord.text}</span>
				</div>
			{/if}
		</div>
	</div>
</section>

<style>
	.sentence span {
		pointer-events: none;
	}

	.drop-zone {
		transition:
			border-color 0.2s,
			background-color 0.2s,
			transform 0.2s;
		min-width: 140px;
		height: 60px;
		border: 3px dashed #cbd5e1;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		vertical-align: middle;
		border-radius: 12px;
		margin: 0 10px;
		pointer-events: auto;
	}

	.drop-zone.filled {
		border-style: solid;
		border-color: #10b981;
		background-color: #ecfdf5;
	}

	.drop-zone :global(.drag-over) {
		border-color: #3b82f6;
		background-color: #dbeafe;
		transform: scale(1.05);
	}

	.word-card-slot {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		width: 100%;
		justify-content: center;
	}
</style>
