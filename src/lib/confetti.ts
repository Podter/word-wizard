import JSConfetti from 'js-confetti';
import { readable } from 'svelte/store';

export const jsConfetti = readable(new JSConfetti());
