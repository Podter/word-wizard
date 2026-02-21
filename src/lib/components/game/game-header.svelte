<script lang="ts">
	import { ArrowLeftIcon, RotateCcwIcon } from '@lucide/svelte';
	import { goto } from '$app/navigation';

	import SettingsMenu from '../settings-menu.svelte';

	interface Props {
		levelId: string;
		levelName: string;
		onReset: () => void;
	}

	const { levelId, levelName, onReset }: Props = $props();
</script>

<header class="relative z-10 flex items-center justify-between bg-white p-6 shadow-sm">
	<div class="flex items-center gap-4">
		<!-- eslint-disable svelte/no-navigation-without-resolve -->
		<button
			onclick={() => goto('/')}
			class="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200"
			title="Back"
		>
			<ArrowLeftIcon size={20} class="text-gray-700" />
		</button>
		<div>
			<h1 class="text-2xl font-bold text-blue-600">{levelName}</h1>
			<p class="text-sm text-gray-500">Level {levelId}</p>
		</div>
	</div>
	<div class="flex gap-3">
		<button
			onclick={onReset}
			class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 transition-colors hover:bg-blue-200"
			title="Reset Game"
		>
			<RotateCcwIcon size={20} class="text-blue-700" />
		</button>
		<SettingsMenu />
	</div>
</header>

<style>
	h1,
	p {
		pointer-events: none;
	}

	button {
		user-select: none;
	}
</style>
