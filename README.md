<div align="center">

# Simon Says Game

**A modern, responsive, and accessible Simon Says memory game built with zero dependencies.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Web Audio API](https://img.shields.io/badge/Audio-Web_Audio_API-38BDF8?style=for-the-badge)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Controls & Sound Mapping](#controls--sound-mapping)
- [How It Works](#how-it-works)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Accessibility & Compatibility](#accessibility--compatibility)
- [Author](#author)

---

## Overview

This project is an interactive **Simon Says** memory game crafted with semantic **HTML5**, modern **CSS3**, and modular **Vanilla JavaScript**. Players observe an increasingly complex sequence of glowing color pads and synthesized musical tones, then repeat the exact pattern using mouse clicks, touch taps, or keyboard shortcuts.

---

## Key Features

- **Full-Sequence Playback & Progressive Pacing**: Replays the complete pattern on every round and gradually accelerates step intervals (from `620 ms` down to `320 ms`) as levels increase.
- **Zero-Asset Synthesized Audio**: Uses the browser's **Web Audio API** (`AudioContext` oscillators) to generate unique tones for each pad plus a distinct game-over buzzer, complete with a **Sound: On/Off** toggle.
- **Live Scoreboard & Persistent Best Score**: Displays real-time **Level**, **Score**, and **Best** score backed by `localStorage` (`simon_says_high_score`).
- **Safe Input Locking**: Locks pad input during sequence playback and level transitions, and clears pending timers on restart to prevent accidental inputs or stale flashes.
- **Multi-Input Support**: Play seamlessly with mouse clicks, touch screens, or keyboard shortcuts.
- **Modern Dark UI**: Glassmorphic card layout, glowing flash animations, and responsive sizing across desktop and mobile viewports.

---

## Controls & Sound Mapping

Click **Start Game** (or press any non-modifier key) to begin. Repeat the sequence using either the color pads or your keyboard:

| Pad Color | Primary Key | Alternate Key | Tone Frequency | Note |
| :--- | :---: | :---: | :---: | :---: |
| **Red** | `Q` | `1` | `329.63 Hz` | E4 |
| **Yellow** | `W` | `2` | `277.18 Hz` | C#4 |
| **Green** | `A` | `3` | `440.00 Hz` | A4 |
| **Purple** | `S` | `4` | `220.00 Hz` | A3 |

> **Note:** On a wrong input, a `130.81 Hz` sawtooth buzzer plays and the screen briefly flashes red.

---

## How It Works

```mermaid
flowchart LR
    A["Idle / Ready"] -->|"Start Button or Keydown"| B["Next Level (+1 Color)"]
    B -->|"Lock Board"| C["Play Full Sequence"]
    C -->|"Unlock Board"| D["Await User Input"]
    D -->|"Wrong Pad"| E["Game Over & Reset"]
    D -->|"Correct Sequence"| F["Update Score & Best"]
    F -->|"900 ms Delay"| B
    E -->|"Play Again / Keydown"| B
```

---

## Project Structure

```text
Simon-Game/
├── index.html   # Semantic layout, scoreboard, accessible pad buttons, and controls
├── style.css    # Dark theme tokens, responsive grid, glow effects, and reduced-motion rules
├── app.js       # Strict-mode game engine, timer management, keyboard bindings, and Web Audio
└── README.md    # Project documentation
```

---

## Getting Started

No package manager, bundler, or build step is required.

### 1. Clone the repository

```bash
git clone https://github.com/Anand9899/Simon-Game.git
cd Simon-Game
```

### 2. Run locally

- **Direct open:** Open `index.html` in any modern web browser.
- **Local static server (optional):**

```bash
# Using Python 3
python -m http.server 5500
```

Then visit `http://localhost:5500` in your browser.

---

## Accessibility & Compatibility

- **Semantic Controls:** Color pads use native `<button type="button">` elements with descriptive `aria-label` attributes and `aria-pressed` state on the audio toggle.
- **Screen-Reader Status:** Game state prompts are announced via an `aria-live="polite"` status banner.
- **Keyboard Focus & Reduced Motion:** Includes high-visibility `:focus-visible` outlines and respects `@media (prefers-reduced-motion: reduce)`.
- **Graceful Fallbacks:** Safely handles restricted `localStorage` contexts and browsers where `AudioContext` is unavailable or suspended.

---

## Author

**Anand Kumar Mishra**
- GitHub: [@Anand9899](https://github.com/Anand9899)
- Repository: [Anand9899/Simon-Game](https://github.com/Anand9899/Simon-Game)
