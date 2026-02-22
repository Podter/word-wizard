<script lang="ts">
	import type { Level } from '$lib/levels/types';
	import { ChevronRightIcon, CircleCheckIcon, PrinterIcon } from '@lucide/svelte';
	import { unlockSpeech } from '$lib/components/game/speak';
	import SettingsMenu from '$lib/components/settings-menu.svelte';
	import { LEVELS } from '$lib/levels';
	import { onMount } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';

	let completedLevels: Set<number> = $state(new Set());

	function getTotalWords(level: Level): number {
		if (level.type === 'simple') return level.words.length;

		const wordMap = level.words as Record<string, { word: string; emoji: string }[]>;
		return Object.values(wordMap).reduce((sum, words) => sum + words.length, 0);
	}

	function loadCompletedLevels() {
		const next = new SvelteSet<number>();
		for (const level of LEVELS) {
			const totalWords = getTotalWords(level);
			if (!totalWords) continue;

			try {
				const saved = localStorage.getItem(`used-words-level-${level.id}`);
				if (!saved) continue;
				const usedWords = JSON.parse(saved);
				if (Array.isArray(usedWords) && usedWords.length >= totalWords) {
					next.add(level.id);
				}
			} catch {
				// Ignore malformed storage entries.
			}
		}

		completedLevels = next;
	}

	onMount(() => {
		loadCompletedLevels();
	});
</script>

<svelte:head>
	<title>WordWizard</title>
	<meta name="description" content="Pick a level and start learning through sentences." />
</svelte:head>

<div class="absolute top-4 right-4 flex gap-3">
	<a
		href="/print"
		class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 transition-colors hover:bg-blue-200"
	>
		<PrinterIcon size={20} class="text-blue-700" />
		<span class="sr-only">Print Levels</span>
	</a>
	<SettingsMenu />
</div>

<div class="min-h-screen bg-linear-to-br from-blue-50 to-blue-100 p-6">
	<div class="mx-auto max-w-6xl py-8">
		<header class="mb-10 text-center">
			<p
				class="mb-4 inline-flex rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-600"
			>
				Welcome! Let&apos;s practice together
			</p>
			<h1 class="mb-3 text-5xl font-bold text-blue-600">WordWizard</h1>
			<p class="text-xl text-gray-600">Pick a level and start learning through sentences</p>
		</header>

		<div class="mb-5 flex items-center justify-between">
			<h2 class="text-xl font-bold text-blue-600">Choose your level</h2>
			<p class="text-sm text-gray-500">Tap a card to begin</p>
		</div>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each LEVELS as level (level.id)}
				{@const isCompleted = completedLevels.has(level.id)}
				<!-- eslint-disable svelte/no-navigation-without-resolve -->
				<a
					href="/level/{level.id}"
					class={`group flex flex-col gap-4 rounded-3xl bg-white p-7 shadow-lg transition-all hover:scale-105 hover:shadow-2xl ${
						isCompleted ? 'ring-2 ring-emerald-200' : ''
					}`}
					onclick={unlockSpeech}
				>
					<div class="flex items-center justify-between">
						<h2 class="text-2xl font-bold text-blue-600">{level.name}</h2>
						<div class="flex items-center gap-2">
							{#if isCompleted}
								<span
									class="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700"
								>
									<CircleCheckIcon class="size-4" />
									Completed
								</span>
							{/if}
							<span
								class="flex aspect-square size-12 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600"
							>
								{level.id}
							</span>
						</div>
					</div>
					<p class="text-sm text-gray-500 capitalize">{level.type.replace('-', ' ')} practice</p>
					<p class="text-sm text-gray-600">{level.description}</p>
					<div
						class="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-600 transition-transform group-hover:translate-x-2"
					>
						<span>Start now</span>
						<ChevronRightIcon class="size-5" />
					</div>
				</a>
			{/each}
		</div>
	</div>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
	}
</style>
