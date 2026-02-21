<script lang="ts">
	import { SettingsIcon, XIcon } from '@lucide/svelte';
	import { confettiEnabled } from '$lib/confetti';
	import { Dialog } from 'bits-ui';

	let isOpen = $state(false);

	$effect(() => localStorage.setItem('confetti-enabled', `${$confettiEnabled}`));

	function resetData() {
		if (confirm('Are you sure you want to reset all data? This action cannot be undone.')) {
			localStorage.clear();
			location.reload();
		}
	}
</script>

<Dialog.Root bind:open={isOpen}>
	<Dialog.Trigger
		class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 transition-colors hover:bg-blue-200"
		title="Settings"
	>
		<SettingsIcon size={20} class="text-blue-700" />
	</Dialog.Trigger>

	<Dialog.Portal>
		<Dialog.Overlay
			class="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-40 bg-black/50 transition-opacity"
		/>
		<Dialog.Content
			class="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-1/2 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border border-slate-200 bg-white p-6 shadow-lg outline-none"
		>
			<div class="absolute top-4 right-4">
				<Dialog.Close
					class="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none active:scale-95"
				>
					<XIcon size={20} />
					<span class="sr-only">Close Settings</span>
				</Dialog.Close>
			</div>

			<Dialog.Title class="text-xl font-bold text-slate-900">Settings</Dialog.Title>

			<Dialog.Description class="mt-2 text-sm text-slate-600">
				Customize your game experience
			</Dialog.Description>

			<div class="mt-6 space-y-3">
				<!-- Confetti Toggle -->
				<!-- svelte-ignore a11y_consider_explicit_label -->
				<div class="flex items-center justify-between rounded-lg bg-slate-50 p-4">
					<label for="confetti" class="text-sm font-medium text-slate-900">
						Confetti Effects
					</label>
					<!-- svelte-ignore a11y_consider_explicit_label -->
					<button
						id="confetti"
						type="button"
						onclick={() => ($confettiEnabled = !$confettiEnabled)}
						class={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:outline-none ${
							$confettiEnabled ? 'bg-blue-600' : 'bg-slate-300'
						}`}
						role="switch"
						aria-checked={$confettiEnabled}
					>
						<!-- svelte-ignore element_invalid_self_closing_tag -->
						<span
							class={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
								$confettiEnabled ? 'translate-x-5' : 'translate-x-0'
							}`}
						/>
					</button>
				</div>

				<!-- Reset Data Section -->
				<div class="rounded-lg border border-red-200 bg-red-50 p-4">
					<p class="mb-3 text-sm font-medium text-slate-900">Reset Data</p>
					<p class="mb-4 text-xs text-slate-600">
						Clear all progress and settings. This action cannot be undone.
					</p>
					<button
						type="button"
						onclick={resetData}
						class="inline-flex h-9 w-full items-center justify-center rounded-lg bg-red-600 px-4 text-sm font-medium text-white transition-colors hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-95"
					>
						Reset Data
					</button>
				</div>
			</div>

			<div class="mt-8 flex justify-end gap-3">
				<Dialog.Close
					class="inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-95"
				>
					Done
				</Dialog.Close>
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
