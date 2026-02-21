<script lang="ts">
	import { LEVELS } from '$lib/levels';
</script>

<svelte:head>
	<title>Learn English - Select a Level</title>
</svelte:head>

<div class="min-h-screen bg-linear-to-br from-blue-50 to-blue-100 p-6">
	<div class="mx-auto max-w-6xl">
		<header class="mb-12 text-center">
			<h1 class="mb-2 text-5xl font-bold text-blue-600">Learn English</h1>
			<p class="text-xl text-gray-600">Vocabulary in Sentences</p>
			<p class="text-lg text-gray-500">คำศัพท์ในประโยค</p>
		</header>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each LEVELS as level (level.id)}
				<!-- eslint-disable svelte/no-navigation-without-resolve -->
				<a
					href="/level/{level.id}"
					class="group flex flex-col gap-4 rounded-3xl bg-white p-8 shadow-lg transition-all hover:scale-105 hover:shadow-2xl"
				>
					<div class="flex items-center justify-between">
						<h2 class="text-2xl font-bold text-blue-600">Level {level.id}</h2>
						<span
							class="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600"
						>
							{level.id}
						</span>
					</div>
					<p class="text-lg font-semibold text-gray-700">{level.name}</p>
					<p class="text-sm text-gray-500 capitalize">{level.type.replace('-', ' ')}</p>
					<div
						class="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-600 transition-transform group-hover:translate-x-2"
					>
						<span>Play</span>
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M9 5l7 7-7 7"
							/>
						</svg>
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
