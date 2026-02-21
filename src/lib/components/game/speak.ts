export function speak(text: string) {
	if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
		window.speechSynthesis.cancel();
		const utterance = new SpeechSynthesisUtterance(text);
		utterance.rate = 1.0;
		window.speechSynthesis.speak(utterance);
	}
}
