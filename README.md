# WordWizard 🧙‍♂️

TODO: add level complete dialog, fix unlockSpeech

An ADHD-friendly English vocabulary learning game designed to help students discover and retain new words through interactive drag-and-drop gameplay.

## About WordWizard

WordWizard gamifies English vocabulary learning with incomplete sentences and draggable word cards. Students complete sentences like "I like **_" or "I eat _**" by dragging the correct words into place. The game provides immediate visual and auditory feedback, making learning engaging and multi-sensory.

### ADHD-Friendly Features

- **Minimal Distraction**: Clean, focused interface with a clear separation between the sentence area and card deck
- **Visual Cues**: High-contrast colors and emojis for easy recognition
- **Multi-Sensory Learning**: Built-in text-to-speech reads words aloud when picked up or dropped
- **Immediate Gratification**: Sound and visual feedback for every action
- **Tactile Feedback**: Smooth drag-and-drop mechanics that work on mouse, touch, and tablet devices
- **Error Tolerance**: Gentle corrections when students attempt illogical combinations—words are returned to the deck with a supportive message

### Game Mechanics

- **Progressive Levels**: Six difficulty levels with varying sentence complexity and vocabulary
- **Category Constraints**: Smart validation (e.g., "I eat" only accepts food items, teaching semantic reasoning)
- **Cross-Platform**: Works seamlessly on desktop, tablet, and mobile devices
- **Audio Assistance**: Optional text-to-speech support to help students connect written words with their pronunciation

## Getting Started

### Installation

Clone the repository and install dependencies:

```bash
bun install
```

### Development

Start the development server:

```bash
bun run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to play.

### Building for Production

Create a production build:

```bash
bun run build
```

Preview the production build:

```bash
bun run preview
```

## Project Structure

- `src/routes/` - Game pages and level routing
- `src/lib/components/game/` - Core game components (sentence board, word cards, game header)
- `src/lib/levels/` - Level data and configurations (6 levels with increasing difficulty)

## Technologies

Built with [SvelteKit](https://kit.svelte.dev/), TypeScript, and Vite.

### Stack

- **Framework**: SvelteKit
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Package Manager**: Bun

Made for learners with ADHD in mind. 🎮📚

_...and vibe-coded + ai generated. its my college assignment and i have to do it. im crine 😭_
