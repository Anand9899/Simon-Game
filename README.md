# Simon Says Game

A modern, responsive, and accessible **Simon Says** memory game built with vanilla **HTML5**, **CSS3**, and **JavaScript**. Watch the color sequence, listen to the tones, and repeat the pattern as it grows longer and faster with every level.

## Features

- **Classic Full-Sequence Playback**: Replays the entire color sequence on every level and gradually increases speed as you advance.
- **Synthesized Web Audio Tones**: Generates distinct musical tones for each pad and a game-over buzzer using the browser's Web Audio API (no external audio files required), with a **Sound: On/Off** toggle.
- **Live Scoreboard & Persistent High Score**: Tracks your current **Level**, **Score**, and **Best** score (saved locally via `localStorage`).
- **Mouse, Touch & Keyboard Controls**: Play by clicking/tapping the color pads or using keyboard shortcuts.
- **Accessible & Responsive UI**: Built with semantic `<button>` elements, `aria-live="polite"` status updates, `:focus-visible` outlines, `prefers-reduced-motion` support, and a mobile-friendly dark theme.

## How to Play

1. Click **Start Game** or press any key to begin.
2. Watch and listen carefully as the pads light up in sequence.
3. Repeat the exact sequence using clicks/taps or keyboard keys:
   - **Red**: `Q` or `1`
   - **Yellow**: `W` or `2`
   - **Green**: `A` or `3`
   - **Purple**: `S` or `4`
4. Completing a round increases your score and adds one more step to the sequence.
5. Clicking the wrong pad ends the round and displays your final score.

## Project Structure

```text
Simon-Game/
├── index.html   # Semantic HTML layout, scoreboard, color pads, and controls
├── style.css    # Responsive dark theme, pad glow effects, and accessibility styles
├── app.js       # Game state management, sequence playback, keyboard input, and Web Audio
└── README.md    # Project documentation
```

## Getting Started

No build tools or dependencies are required.

```bash
git clone https://github.com/Anand9899/Simon-Game.git
cd Simon-Game
```

Open `index.html` directly in any modern web browser (or serve it with a local static server such as VS Code Live Server).

## Tech Stack

- **HTML5**
- **CSS3** (CSS Custom Properties, Grid, Flexbox, `aspect-ratio`)
- **JavaScript (ES6+)** (DOM manipulation, `localStorage`, Web Audio API)
