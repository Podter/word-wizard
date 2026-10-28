<script lang="ts">
	import type { Level, Word } from '$lib/levels/types';
	import { ArrowLeftIcon } from '@lucide/svelte';
	import QrCode from '$lib/components/qr-code.svelte';
	import { LEVELS } from '$lib/levels';

	function getSentenceParts(sentence: string) {
		return sentence
			.split(/\{(\w+)\}/)
			.filter(Boolean)
			.map((part, i) => (i % 2 === 0 ? part : { type: 'placeholder' as const, id: part }));
	}

	function getAllWords(level: Level) {
		if (level.type === 'simple') {
			return level.words;
		}
		return Object.entries(level.words).flatMap(([category, words]) =>
			(words as Word[]).map((w) => ({ ...w, category }))
		);
	}

	function chunkWords<T>(words: T[], chunkSize: number): T[][] {
		const chunks: T[][] = [];
		for (let i = 0; i < words.length; i += chunkSize) {
			chunks.push(words.slice(i, i + chunkSize));
		}
		return chunks;
	}

	const WORDS_PER_PAGE = 20;
</script>

<svelte:head>
	<title>WordWizard - Print All Levels</title>
</svelte:head>

{#snippet dropZone()}
	<div
		class="mx-2.5 inline-flex min-w-45 items-center justify-center rounded-2xl border-3 border-dashed border-slate-300 align-middle"
		style="height: 72px;"
	></div>
{/snippet}

<div class="sticky top-0 z-10 bg-white px-5 py-4 shadow-sm print:hidden">
	<div class="mx-auto flex max-w-4xl items-center justify-between">
		<a
			href="/"
			class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700"
		>
			<ArrowLeftIcon size={20} />
			Back
		</a>
		<p class="text-center text-sm text-slate-600">
			Press <kbd class="rounded bg-slate-200 px-2 py-1 font-mono text-xs">Ctrl/Cmd + P</kbd> to print
			this page
		</p>
	</div>
</div>

<div class="mx-auto bg-white p-5 print:p-0">
	{#each LEVELS as level (level.id)}
		<!-- Sentence Board Page -->
		<div class="flex min-h-[170mm] flex-col">
			<div class="mb-5 text-center">
				<h1 class="mb-2 text-[20px] font-bold text-blue-600">WordWizard</h1>
				<h2 class="text-[32px] font-extrabold text-[#1e3a5f]">{level.name}</h2>
			</div>

			<div
				class="relative flex min-h-[704px] flex-1 flex-col justify-center gap-16 rounded-3xl border-4 border-blue-100 bg-[#f0f9ff] px-12 py-10 shadow-sm print:shadow-none"
			>
				{#if level.type === 'simple'}
					<div
						class="flex scale-150 flex-wrap items-center justify-center gap-2 text-[40px] font-bold text-slate-700"
					>
						<span>{level.sentence}</span>
						{@render dropZone()}
					</div>
				{:else if level.type === 'multiple-sentences'}
					{#each Object.entries(level.sentences) as [slotId, sentenceTemplate] (slotId)}
						<div
							class="flex scale-150 flex-wrap items-center justify-center gap-2 text-[40px] font-bold text-slate-700"
						>
							<span>{sentenceTemplate}</span>
							{@render dropZone()}
						</div>
					{/each}
				{:else if level.type === 'long-sentence'}
					<div
						class="flex scale-150 flex-wrap items-center justify-center gap-2 text-[40px] font-bold text-slate-700"
					>
						{#each getSentenceParts(level.sentence) as part}
							{#if typeof part === 'string'}
								<span>{part}</span>
							{:else}
								{@render dropZone()}
							{/if}
						{/each}
					</div>
				{/if}
				<!-- QR Code -->
				<div class="absolute right-6 bottom-6 size-24 border-2 border-slate-400 bg-white">
					<QrCode url={`https://wordwizard.podter.me/level/${level.id}`} />
				</div>
			</div>
		</div>

		<div class="h-0 break-after-page"></div>

		<!-- Word Cards Pages -->
		{@const allWords = getAllWords(level)}
		{@const wordChunks = chunkWords(allWords, WORDS_PER_PAGE)}
		{#each wordChunks as wordChunk, pageIndex (pageIndex)}
			<div class="break-inside-avoid">
				<div class="mb-5 text-center">
					<h1 class="mb-1 text-[28px] font-extrabold text-[#1e3a5f]">
						{level.name} - Word Cards
						{#if wordChunks.length > 1}
							(Page {pageIndex + 1}/{wordChunks.length})
						{/if}
					</h1>
				</div>
				<div class="flex flex-wrap justify-center gap-24">
					{#each wordChunk as word}
						<div
							class="flex min-w-45 scale-150 items-center justify-center gap-3 rounded-2xl border-3 border-slate-300 bg-white px-4 shadow-md print:shadow-none"
							style="height: 72px;"
						>
							<span class="text-[30px] leading-none">{word.emoji}</span>
							<span class="text-xl font-bold text-slate-700">{word.word}</span>
						</div>
					{/each}
				</div>
			</div>

			<div class="h-0 break-after-page"></div>
		{/each}
	{/each}
</div>

<style>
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
</style>
