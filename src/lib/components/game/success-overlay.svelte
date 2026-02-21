<script lang="ts">
	export let onClose: () => void;
</script>

<div class="celebration">
	<div
		class="animate-pop rounded-3xl border-4 border-green-400 bg-white p-10 text-center shadow-2xl"
	>
		<span class="mb-4 block text-7xl">🌟</span>
		<h2 class="mb-2 text-3xl font-bold text-green-600">Great Job!</h2>
		<button
			on:click={onClose}
			class="mt-6 rounded-full bg-green-500 px-8 py-3 text-lg font-bold text-white transition-transform hover:bg-green-600 active:scale-95"
		>
			Keep Playing
		</button>
	</div>
</div>

<style>
	.celebration {
		position: fixed;
		inset: 0;
		background: rgba(255, 255, 255, 0.8);
		backdrop-filter: blur(4px);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 2000;
	}

	@keyframes pop {
		0% {
			transform: scale(0.8);
			opacity: 0;
		}
		100% {
			transform: scale(1);
			opacity: 1;
		}
	}

	.animate-pop {
		animation: pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
	}
</style>
