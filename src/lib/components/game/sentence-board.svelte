<script lang="ts">
	import type { LongSentenceLevel, MultipleSentencesLevel, SimpleLevel } from '$lib/levels/types';

	import type { Word } from './types';

	interface Props {
		level: SimpleLevel | MultipleSentencesLevel | LongSentenceLevel;
		filledSlots: Record<string, Word | null>;
		onSlotCleared: (slotId: string) => void;
	}

	const { level, filledSlots, onSlotCleared }: Props = $props();

	// Split sentence by placeholders like {place}, {job}, etc.
	function getSentenceParts(sentence: string): (string | { type: 'placeholder'; id: string })[] {
		const parts: (string | { type: 'placeholder'; id: string })[] = [];
		const regex = /{(\w+)}/g;
		let lastIndex = 0;
		let match;

		while ((match = regex.exec(sentence)) !== null) {
			if (match.index > lastIndex) {
				parts.push(sentence.substring(lastIndex, match.index));
			}
			parts.push({ type: 'placeholder', id: match[1] });
			lastIndex = match.index + match[0].length;
		}

		if (lastIndex < sentence.length) {
			parts.push(sentence.substring(lastIndex));
		}

		return parts;
	}

	function handleRightClick(e: MouseEvent, slotId: string) {
		e.preventDefault();
		onSlotCleared(slotId);
	}
</script>

<section
	class="flex flex-1 flex-col justify-center gap-12 rounded-3xl border-4 border-blue-100 bg-white p-8 shadow-sm"
>
	{#if level.type === 'simple'}
		<div
			class="sentence flex flex-wrap items-center justify-center text-3xl font-bold text-slate-700 md:text-5xl"
		>
			<span>{level.sentence}</span>
			<div
				id="slot-0"
				class="drop-zone"
				class:filled={filledSlots['0']}
				data-type="any"
				oncontextmenu={(e) => handleRightClick(e, '0')}
				role="button"
				tabindex="0"
			>
				{#if filledSlots['0']}
					<div class="word-card-slot">
						<span class="text-3xl">{filledSlots['0'].emoji}</span>
						<span class="text-xl font-bold text-slate-700">{filledSlots['0'].text}</span>
					</div>
				{/if}
			</div>
		</div>
	{:else if level.type === 'multiple-sentences'}
		{#each Object.entries(level.sentences) as [slotId, sentenceTemplate] (slotId)}
			<div
				class="sentence flex flex-wrap items-center justify-center text-3xl font-bold text-slate-700 md:text-5xl"
			>
				<span>{sentenceTemplate}</span>
				<div
					id="slot-{slotId}"
					class="drop-zone"
					class:filled={filledSlots[slotId]}
					data-type={slotId}
					oncontextmenu={(e) => handleRightClick(e, slotId)}
					role="button"
					tabindex="0"
				>
					{#if filledSlots[slotId]}
						<div class="word-card-slot">
							<span class="text-3xl">{filledSlots[slotId].emoji}</span>
							<span class="text-xl font-bold text-slate-700">{filledSlots[slotId].text}</span>
						</div>
					{/if}
				</div>
			</div>
		{/each}
	{:else if level.type === 'long-sentence'}
		<div
			class="sentence flex flex-wrap items-center justify-center text-3xl font-bold text-slate-700 md:text-5xl"
		>
			{#each getSentenceParts(level.sentence) as part, i (i)}
				{#if typeof part === 'string'}
					<span>{part}</span>
				{:else}
					<div
						id="slot-{part.id}"
						class="drop-zone"
						class:filled={filledSlots[part.id]}
						data-type={part.id}
						oncontextmenu={(e) => handleRightClick(e, part.id)}
						role="button"
						tabindex="0"
					>
						{#if filledSlots[part.id]}
							<div class="word-card-slot">
								<span class="text-3xl">{filledSlots[part.id]?.emoji}</span>
								<span class="text-xl font-bold text-slate-700">{filledSlots[part.id]?.text}</span>
							</div>
						{/if}
					</div>
				{/if}
			{/each}
		</div>
	{/if}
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
