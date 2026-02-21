<script lang="ts">
	interface Props {
		onReset: () => void;
	}

	const { onReset }: Props = $props();
</script>

<header class="relative z-10 flex items-center justify-between bg-white p-6 shadow-sm">
	<div>
		<h1 class="text-2xl font-bold text-blue-600">Smart English</h1>
		<p class="text-sm text-gray-500">Vocabulary in Sentences (คำศัพท์ในประโยค)</p>
	</div>
	<button
		onclick={onReset}
		class="pointer-events-auto rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700 transition-colors hover:bg-blue-200"
	>
		Reset Game
	</button>
</header>

<style>
	h1,
	p {
		pointer-events: none;
	}
</style>
