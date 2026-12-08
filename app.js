"use strict";

(() => {
    const COLORS = ["red", "yellow", "green", "purple"];
    const STORAGE_KEY = "simon_says_high_score";

    const PAD_FREQUENCIES = {
        red: 329.63,    // E4
        yellow: 277.18, // C#4
        green: 440.0,   // A4
        purple: 220.0   // A3
    };

    const KEY_TO_COLOR = {
        q: "red",
        "1": "red",
        w: "yellow",
        "2": "yellow",
        a: "green",
        "3": "green",
        s: "purple",
        "4": "purple"
    };

    const elements = {
        board: document.querySelector(".board"),
        pads: document.querySelectorAll(".pad"),
        status: document.getElementById("status-message"),
        level: document.getElementById("level-display"),
        score: document.getElementById("score-display"),
        highScore: document.getElementById("high-score-display"),
        startBtn: document.getElementById("start-btn"),
        soundBtn: document.getElementById("sound-btn")
    };

    const state = {
        gameSeq: [],
        userSeq: [],
        started: false,
        acceptingInput: false,
        level: 0,
        score: 0,
        highScore: loadHighScore(),
        beatHighScore: false,
        soundEnabled: true,
        audioCtx: null,
        timers: []
    };

    function loadHighScore() {
        try {
            const saved = Number.parseInt(localStorage.getItem(STORAGE_KEY), 10);
            return Number.isFinite(saved) && saved > 0 ? saved : 0;
        } catch {
            return 0;
        }
    }

    function saveHighScore(value) {
        try {
            localStorage.setItem(STORAGE_KEY, String(value));
        } catch {
            // Ignore storage failures in restricted browsing contexts.
        }
    }

    function schedule(fn, delay) {
        const id = window.setTimeout(() => {
            state.timers = state.timers.filter((timerId) => timerId !== id);
            fn();
        }, delay);
        state.timers.push(id);
        return id;
    }

    function clearTimers() {
        for (const id of state.timers) {
            window.clearTimeout(id);
        }
        state.timers = [];
    }

    function getAudioContext() {
        if (!state.soundEnabled) {
            return null;
        }
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) {
            return null;
        }
        if (!state.audioCtx) {
            state.audioCtx = new AudioCtx();
        }
        if (state.audioCtx.state === "suspended") {
            state.audioCtx.resume().catch(() => {});
        }
        return state.audioCtx;
    }

    function playTone(frequency, durationMs = 220, type = "sine") {
        const ctx = getAudioContext();
        if (!ctx) {
            return;
        }
        const now = ctx.currentTime;
        const durationSec = durationMs / 1000;
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

        oscillator.connect(gain);
        gain.connect(ctx.destination);

        oscillator.start(now);
        oscillator.stop(now + durationSec);
    }

    function setBoardLocked(locked) {
        state.acceptingInput = !locked;
        elements.board.classList.toggle("is-locked", locked);
    }

    function setStatus(html, variant = "") {
        elements.status.className = "status-message";
        if (variant) {
            elements.status.classList.add(variant);
        }
        elements.status.innerHTML = html;
    }

    function updateScoreboard() {
        elements.level.textContent = String(state.level);
        elements.score.textContent = String(state.score);
        elements.highScore.textContent = String(state.highScore);
    }

    function flashPad(color, cssClass, durationMs = 280) {
        const pad = document.getElementById(color);
        if (!pad) {
            return;
        }
        pad.classList.add(cssClass);
        playTone(PAD_FREQUENCIES[color], durationMs);

        schedule(() => {
            pad.classList.remove(cssClass);
        }, durationMs);
    }

    function getStepDelay() {
        // Gradually speed up sequence playback at higher levels while staying readable.
        return Math.max(320, 620 - (state.level - 1) * 28);
    }

    function playSequence() {
        setBoardLocked(true);
        setStatus("Watch the sequence carefully...");

        const stepDelay = getStepDelay();
        const flashDuration = Math.min(300, Math.floor(stepDelay * 0.6));

        state.gameSeq.forEach((color, idx) => {
            schedule(() => {
                flashPad(color, "is-game-flash", flashDuration);
            }, 350 + idx * stepDelay);
        });

        const totalPlaybackTime = 350 + state.gameSeq.length * stepDelay;
        schedule(() => {
            if (!state.started) {
                return;
            }
            setBoardLocked(false);
            setStatus(`Your turn! Repeat ${state.gameSeq.length} step${state.gameSeq.length > 1 ? "s" : ""}.`);
        }, totalPlaybackTime);
    }

    function nextLevel() {
        state.userSeq = [];
        state.level += 1;
        updateScoreboard();

        const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
        state.gameSeq.push(randomColor);
        playSequence();
    }

    function startGame() {
        clearTimers();
        for (const pad of elements.pads) {
            pad.classList.remove("is-game-flash", "is-user-flash");
        }
        document.body.classList.remove("game-over-flash");

        state.gameSeq = [];
        state.userSeq = [];
        state.level = 0;
        state.score = 0;
        state.beatHighScore = false;
        state.started = true;
        elements.startBtn.textContent = "Restart";

        updateScoreboard();
        nextLevel();
    }

    function handleGameOver() {
        const finalScore = state.score;
        const isNewBest = state.beatHighScore;

        clearTimers();
        setBoardLocked(true);
        state.started = false;
        elements.startBtn.textContent = "Play Again";

        playTone(130.81, 420, "sawtooth");
        document.body.classList.add("game-over-flash");
        schedule(() => {
            document.body.classList.remove("game-over-flash");
        }, 300);

        const bestNote = isNewBest ? " New best score!" : "";
        setStatus(
            `Game Over! Final score: <strong>${finalScore}</strong>.${bestNote} Press <strong>Play Again</strong> or any key.`,
            "is-error"
        );
    }

    function handleUserInput(color) {
        if (!state.started || !state.acceptingInput) {
            return;
        }

        flashPad(color, "is-user-flash", 200);
        state.userSeq.push(color);

        const currentIdx = state.userSeq.length - 1;
        if (state.userSeq[currentIdx] !== state.gameSeq[currentIdx]) {
            handleGameOver();
            return;
        }

        if (state.userSeq.length === state.gameSeq.length) {
            setBoardLocked(true);
            state.score += 1;
            if (state.score > state.highScore) {
                state.highScore = state.score;
                state.beatHighScore = true;
                saveHighScore(state.highScore);
            }
            updateScoreboard();
            setStatus("Nice! Next level coming up...", "is-success");

            schedule(() => {
                if (state.started) {
                    nextLevel();
                }
            }, 900);
        }
    }

    function toggleSound() {
        state.soundEnabled = !state.soundEnabled;
        elements.soundBtn.setAttribute("aria-pressed", String(state.soundEnabled));
        elements.soundBtn.textContent = `Sound: ${state.soundEnabled ? "On" : "Off"}`;
    }

    function bindEvents() {
        elements.startBtn.addEventListener("click", startGame);
        elements.soundBtn.addEventListener("click", toggleSound);

        for (const pad of elements.pads) {
            pad.addEventListener("click", () => {
                handleUserInput(pad.dataset.color);
            });
        }

        document.addEventListener("keydown", (event) => {
            if (event.repeat) {
                return;
            }
            const key = event.key.toLowerCase();

            if (!state.started) {
                if (key === "tab" || key === "shift" || key === "control" || key === "alt" || key === "meta") {
                    return;
                }
                // Avoid double-triggering when Enter/Space activates a focused control button.
                if ((key === "enter" || key === " ") && document.activeElement?.tagName === "BUTTON") {
                    return;
                }
                startGame();
                return;
            }

            const mappedColor = KEY_TO_COLOR[key];
            if (mappedColor) {
                handleUserInput(mappedColor);
            }
        });
    }

    updateScoreboard();
    setBoardLocked(true);
    bindEvents();
})();
