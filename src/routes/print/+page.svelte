<script lang="ts">
	import type {
		Level,
		LongSentenceLevel,
		MultipleSentencesLevel,
		SimpleLevel
	} from '$lib/levels/types';
	import { LEVELS } from '$lib/levels';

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

	function getAllWords(level: Level): { word: string; emoji: string; category?: string }[] {
		if (level.type === 'simple') {
			return level.words.map((w) => ({ word: w.word, emoji: w.emoji }));
		} else {
			const all: { word: string; emoji: string; category?: string }[] = [];
			for (const [category, words] of Object.entries(level.words)) {
				for (const w of words as { word: string; emoji: string }[]) {
					all.push({ word: w.word, emoji: w.emoji, category });
				}
			}
			return all;
		}
	}
</script>

<svelte:head>
	<title>WordWizard - Print All Levels</title>
</svelte:head>

<div class="print-page">
	{#each LEVELS as level (level.id)}
		<!-- Sentence Board Page (landscape, full A4) -->
		<div class="board-page">
			<div class="level-header">
				<h1>{level.name}</h1>
			</div>

			<div class="sentence-board">
				{#if level.type === 'simple'}
					<div class="sentence">
						<span>{level.sentence}</span>
						<div class="drop-zone"></div>
					</div>
				{:else if level.type === 'multiple-sentences'}
					{#each Object.entries(level.sentences) as [slotId, sentenceTemplate] (slotId)}
						<div class="sentence">
							<span>{sentenceTemplate}</span>
							<div class="drop-zone">
								<span class="slot-label">{slotId}</span>
							</div>
						</div>
					{/each}
				{:else if level.type === 'long-sentence'}
					<div class="sentence">
						{#each getSentenceParts(level.sentence) as part}
							{#if typeof part === 'string'}
								<span>{part}</span>
							{:else}
								<div class="drop-zone">
									<span class="slot-label">{part.id}</span>
								</div>
							{/if}
						{/each}
					</div>
				{/if}
			</div>
		</div>

		<div class="page-break"></div>

		<!-- Word Cards Page(s) -->
		<div class="cards-page">
			<div class="level-header">
				<h1>{level.name} - Word Cards</h1>
			</div>
			<div class="word-cards-grid">
				{#each getAllWords(level) as word}
					<div class="word-card">
						<span class="word-emoji">{word.emoji}</span>
						<span class="word-text">{word.word}</span>
					</div>
				{/each}
			</div>
		</div>

		<div class="page-break"></div>
	{/each}
</div>

<style>
	/* ===== Page & Print Setup ===== */
	@media print {
		@page {
			size: A4 landscape;
			margin: 10mm;
		}

		:global(body) {
			background-color: white !important;
			-webkit-print-color-adjust: exact;
			print-color-adjust: exact;
		}
	}

	.print-page {
		margin: 0 auto;
		padding: 20px;
		background: white;
	}

	.page-break {
		page-break-after: always;
		break-after: page;
		height: 0;
	}

	/* ===== Shared ===== */
	.level-header {
		margin-bottom: 20px;
		text-align: center;
	}

	.level-header h1 {
		font-size: 28px;
		font-weight: 800;
		color: #1e3a5f;
		margin: 0 0 4px;
	}

	.level-header p {
		font-size: 15px;
		color: #64748b;
		margin: 0;
	}

	/* ===== Board Page (full landscape A4) ===== */
	.board-page {
		display: flex;
		flex-direction: column;
		min-height: 170mm; /* fill landscape A4 height minus margins */
	}

	.sentence-board {
		border: 4px solid #dbeafe;
		background-color: white;
		border-radius: 24px;
		padding: 40px 48px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 24px;
	}

	.sentence-board h2 {
		font-size: 16px;
		font-weight: 700;
		color: #93c5fd;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin: 0;
		text-align: center;
	}

	.sentence {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		font-size: 40px;
		font-weight: 700;
		color: #334155;
		gap: 8px;
	}

	.drop-zone {
		min-width: 180px;
		height: 72px;
		border: 3px dashed #cbd5e1;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		vertical-align: middle;
		border-radius: 16px;
		margin: 0 10px;
	}

	.slot-label {
		font-size: 14px;
		font-weight: 600;
		color: #94a3b8;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	/* ===== Cards Page ===== */
	.cards-page {
		page-break-inside: avoid;
	}

	.word-cards-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		justify-content: center;
	}

	.word-card {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		min-width: 180px;
		height: 72px;
		border: 3px solid #cbd5e1;
		background: white;
		border-radius: 16px;
		padding: 0 16px;
		box-shadow:
			0 4px 6px -1px rgba(0, 0, 0, 0.1),
			0 2px 4px -2px rgba(0, 0, 0, 0.1);
	}

	.word-emoji {
		font-size: 30px;
		line-height: 1;
	}

	.word-text {
		font-size: 20px;
		font-weight: 700;
		color: #334155;
	}

	/* ===== Print-specific tweaks ===== */
	@media print {
		.print-page {
			padding: 0;
		}

		.sentence-board {
			box-shadow: none;
		}

		.word-card {
			box-shadow: none;
			border-color: #cbd5e1;
		}
	}
</style>
