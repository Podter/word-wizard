# WordWizard

An interactive word-learning game built with SvelteKit. Master English vocabulary through engaging levels with speech recognition and visual feedback.

## Features

- 📚 **6 Progressive Levels** - Advance through increasingly challenging word puzzles
- 🎤 **Speech Recognition** - Speak to interact with the game
- ✨ **Confetti Celebrations** - Visual rewards for correct answers
- 💬 **Interactive Gameplay** - Word cards, sentence boards, and real-time feedback
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile

## Getting Started

### Prerequisites

- Node.js 16+ or Bun
- npm, yarn, or bun package manager

### Installation

1. Clone the repository
2. Install dependencies:

```sh
npm install
# or
bun install
```

### Development

Start the development server:

```sh
npm run dev

# Open in browser automatically
npm run dev -- --open
```

Development server runs on `http://localhost:5173`

### Building

Create a production build:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

## Project Structure

```
src/
├── lib/
│   ├── components/game/    # Game UI components
│   ├── levels/             # Level definitions (1-6)
│   └── confetti.ts         # Celebration effects
├── routes/
│   ├── +page.svelte        # Home page
│   └── level/[id]/         # Dynamic level pages
└── app.html                # Root HTML template
```

## Deployment

This project uses SvelteKit and can be deployed to various platforms. See the [SvelteKit adapter documentation](https://svelte.dev/docs/kit/adapters) for your target environment.
