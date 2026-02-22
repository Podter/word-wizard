export function speak(text: string): Promise<void> {
	return new Promise((resolve) => {
		if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
			window.speechSynthesis.cancel();
			const utterance = new SpeechSynthesisUtterance(text);
			utterance.rate = 1.0;

			utterance.onend = () => resolve();
			utterance.onerror = () => resolve();

			window.speechSynthesis.speak(utterance);
		} else {
			resolve();
		}
	});
}

export function unlockSpeech() {
	const utterance = new SpeechSynthesisUtterance('');
	window.speechSynthesis.speak(utterance);
}
