/**
 * Video-player playback controller: Play/Pause, Prev/Next, Reset, Scrubber,
 * Speed selector (0.5x, 1x, 1.5x, 2x), and Keyboard Shortcuts.
 */
window.PlaybackControls = (function () {
    let steps = [];
    let currentIndex = 0;
    let isPlaying = false;
    let speed = 1;
    let timerId = null;
    let onStepChangeCallback = null;

    function init(onStepChange) {
        onStepChangeCallback = onStepChange;

        document.getElementById("btnReset").addEventListener("click", reset);
        document.getElementById("btnPrev").addEventListener("click", prevStep);
        document.getElementById("btnNext").addEventListener("click", nextStep);
        document.getElementById("btnPlayPause").addEventListener("click", togglePlay);

        const scrubber = document.getElementById("stepScrubber");
        scrubber.addEventListener("input", (e) => {
            pause();
            goToStep(parseInt(e.target.value, 10));
        });

        document.querySelectorAll(".speed-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                speed = parseFloat(btn.getAttribute("data-speed")) || 1;
                document.querySelectorAll(".speed-btn").forEach(b => {
                    b.className = "speed-btn px-2 py-1 rounded text-slate-400 hover:text-white";
                });
                btn.className = "speed-btn px-2 py-1 rounded bg-blue-600 text-white";
                if (isPlaying) {
                    scheduleNext();
                }
            });
        });

        // Keyboard shortcuts: Space, ArrowLeft, ArrowRight, R
        window.addEventListener("keydown", (e) => {
            const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : "";
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

            if (e.code === "Space") {
                e.preventDefault();
                togglePlay();
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                pause();
                nextStep();
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                pause();
                prevStep();
            } else if (e.key === "r" || e.key === "R") {
                e.preventDefault();
                reset();
            }
        });
    }

    function loadSteps(newSteps) {
        pause();
        steps = Array.isArray(newSteps) ? newSteps : [];
        currentIndex = 0;

        const scrubber = document.getElementById("stepScrubber");
        scrubber.min = 0;
        scrubber.max = Math.max(0, steps.length - 1);
        scrubber.value = 0;

        emitCurrent();
    }

    function goToStep(index) {
        if (steps.length === 0) return;
        currentIndex = Math.max(0, Math.min(steps.length - 1, index));
        emitCurrent();
    }

    function nextStep() {
        if (currentIndex < steps.length - 1) {
            goToStep(currentIndex + 1);
        } else {
            pause();
        }
    }

    function prevStep() {
        if (currentIndex > 0) {
            goToStep(currentIndex - 1);
        }
    }

    function reset() {
        pause();
        goToStep(0);
    }

    function togglePlay() {
        if (isPlaying) {
            pause();
        } else {
            if (currentIndex >= steps.length - 1) {
                currentIndex = 0;
                emitCurrent();
            }
            play();
        }
    }

    function play() {
        if (steps.length <= 1) return;
        isPlaying = true;
        updatePlayButton();
        scheduleNext();
    }

    function pause() {
        isPlaying = false;
        if (timerId) {
            clearTimeout(timerId);
            timerId = null;
        }
        updatePlayButton();
    }

    function scheduleNext() {
        if (timerId) clearTimeout(timerId);
        const delayMs = Math.round(950 / speed);
        timerId = setTimeout(() => {
            if (!isPlaying) return;
            if (currentIndex < steps.length - 1) {
                goToStep(currentIndex + 1);
                scheduleNext();
            } else {
                pause();
            }
        }, delayMs);
    }

    function updatePlayButton() {
        const icon = document.getElementById("playPauseIcon");
        const label = document.getElementById("playPauseLabel");
        if (icon) icon.innerHTML = isPlaying ? "&#10074;&#10074;" : "&#9654;";
        if (label) label.textContent = isPlaying ? "Pause" : "Play";
    }

    function emitCurrent() {
        const scrubber = document.getElementById("stepScrubber");
        const counter = document.getElementById("stepCounter");
        if (scrubber) scrubber.value = currentIndex;
        if (counter) counter.textContent = `Step ${steps.length ? currentIndex + 1 : 0} / ${steps.length}`;

        if (onStepChangeCallback && steps[currentIndex]) {
            onStepChangeCallback(steps[currentIndex], currentIndex);
        }
    }

    return { init, loadSteps, pause, reset };
})();
