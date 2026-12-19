/**
 * CodeTrace Main Application Controller
 * Wires together problem switching, custom inputs, Java REST API calls,
 * Simple Analogy mode, Code Viewer, Visualizers, Playback, and SQL History.
 */
(function () {
    let problemsById = {};
    let currentProblemId = "count-primes";
    let currentInputs = {
        "count-primes": { n: 10 },
        "reverse-integer": { x: 1234 },
        "binary-search": { nums: [2, 5, 8, 12, 16, 23, 38, 56, 72], target: 23 },
        "two-sum": { nums: [2, 7, 11, 15], target: 9, mode: "hashmap" }
    };

    const FILE_NAMES = {
        "count-primes": "CountPrimes.java",
        "reverse-integer": "ReverseInteger.java",
        "binary-search": "BinarySearch.java",
        "two-sum": "TwoSum.java"
    };

    async function bootstrap() {
        // 1. Initialize Playback & History Drawer
        window.PlaybackControls.init((step) => {
            window.CodeViewer.setActiveLine(step.activeLine);
            window.CodeTraceVisualizers.renderStep(step);
        });

        window.HistoryDrawer.init(handleHistoryReplay);

        // 2. Bind Top Navigation Controls
        document.getElementById("problemSelect").addEventListener("change", (e) => {
            selectProblem(e.target.value, true);
        });

        document.getElementById("btnModeVisualizer").addEventListener("click", () => setWorkspaceMode("visualizer"));
        document.getElementById("btnModeAnalogy").addEventListener("click", () => setWorkspaceMode("analogy"));
        document.getElementById("btnBackToVisualizer").addEventListener("click", () => setWorkspaceMode("visualizer"));

        // 3. Load Problems from Java + SQL Backend (with offline fallback)
        const list = await window.CodeTraceAPI.fetchProblems();
        list.forEach(p => { problemsById[p.id] = p; });

        // 4. Launch initial problem
        await selectProblem("count-primes", true);
        await window.HistoryDrawer.refresh();
    }

    function setWorkspaceMode(mode) {
        const viz = document.getElementById("visualizerView");
        const ana = document.getElementById("analogyView");
        const bViz = document.getElementById("btnModeVisualizer");
        const bAna = document.getElementById("btnModeAnalogy");

        if (mode === "analogy") {
            window.PlaybackControls.pause();
            viz.classList.add("hidden");
            ana.classList.remove("hidden");
            bAna.className = "px-3 py-1.5 rounded-md bg-blue-600 text-white shadow transition";
            bViz.className = "px-3 py-1.5 rounded-md text-slate-400 hover:text-white transition";
        } else {
            ana.classList.add("hidden");
            viz.classList.remove("hidden");
            bViz.className = "px-3 py-1.5 rounded-md bg-blue-600 text-white shadow transition";
            bAna.className = "px-3 py-1.5 rounded-md text-slate-400 hover:text-white transition";
        }
    }

    async function selectProblem(problemId, saveHistory) {
        currentProblemId = problemId;
        document.getElementById("problemSelect").value = problemId;

        const problem = problemsById[problemId];
        if (problem) {
            renderAnalogyCard(problem);
        }
        renderInputControls(problemId);
        await executeCurrentProblem(saveHistory);
    }

    function renderAnalogyCard(problem) {
        document.getElementById("analogyCategory").textContent = problem.category;
        document.getElementById("analogyTitle").textContent = problem.analogyTitle;
        document.getElementById("analogyDifficulty").textContent = problem.difficulty;
        document.getElementById("analogyText").textContent = problem.analogyText;
        document.getElementById("analogyTime").textContent = problem.timeComplexity;
        document.getElementById("analogySpace").textContent = problem.spaceComplexity;

        const listEl = document.getElementById("analogyStepsList");
        listEl.innerHTML = (problem.realWorldSteps || []).map(s => `
            <li class="flex items-start gap-2.5">
                <span class="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0"></span>
                <span>${s}</span>
            </li>
        `).join("");
    }

    function renderInputControls(problemId) {
        const container = document.getElementById("inputControlsContainer");
        const inp = currentInputs[problemId];

        if (problemId === "count-primes") {
            container.innerHTML = `
                <label class="flex items-center gap-3 text-sm text-slate-300 flex-1 min-w-[220px]">
                    <span class="font-mono text-xs text-slate-400">n =</span>
                    <input id="inpPrimesN" type="range" min="3" max="30" value="${inp.n}" class="flex-1 accent-blue-500 cursor-pointer" />
                    <span id="inpPrimesNVal" class="font-mono font-bold text-blue-300 w-7 text-right">${inp.n}</span>
                </label>
                <button id="btnRunTrace" type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition">
                    Run & Save to SQL
                </button>
            `;
            const slider = document.getElementById("inpPrimesN");
            const valLabel = document.getElementById("inpPrimesNVal");
            slider.addEventListener("input", () => {
                valLabel.textContent = slider.value;
                currentInputs["count-primes"].n = parseInt(slider.value, 10);
                executeCurrentProblem(false);
            });
            document.getElementById("btnRunTrace").addEventListener("click", () => executeCurrentProblem(true));
            return;
        }

        if (problemId === "reverse-integer") {
            container.innerHTML = `
                <label class="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <span>x =</span>
                    <input id="inpReverseX" type="number" value="${inp.x}"
                        class="w-36 bg-canvas border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500" />
                </label>
                <div class="flex items-center gap-1.5">
                    <button type="button" data-preset="1234" class="preset-x px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300">1234</button>
                    <button type="button" data-preset="-456" class="preset-x px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300">-456</button>
                    <button type="button" data-preset="1200" class="preset-x px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300">1200</button>
                </div>
                <button id="btnRunTrace" type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition">
                    Trace
                </button>
            `;
            const xInput = document.getElementById("inpReverseX");
            const trigger = () => {
                const parsed = parseInt(xInput.value, 10);
                currentInputs["reverse-integer"].x = isNaN(parsed) ? 0 : parsed;
                executeCurrentProblem(true);
            };
            document.getElementById("btnRunTrace").addEventListener("click", trigger);
            xInput.addEventListener("keydown", (e) => { if (e.key === "Enter") trigger(); });
            container.querySelectorAll(".preset-x").forEach(btn => {
                btn.addEventListener("click", () => {
                    xInput.value = btn.getAttribute("data-preset");
                    trigger();
                });
            });
            return;
        }

        if (problemId === "binary-search") {
            container.innerHTML = `
                <label class="flex items-center gap-2 text-xs font-mono text-slate-300 flex-1 min-w-[200px]">
                    <span>nums =</span>
                    <input id="inpBsNums" type="text" value="${inp.nums.join(", ")}"
                        class="flex-1 bg-canvas border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500" />
                </label>
                <label class="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <span>target =</span>
                    <input id="inpBsTarget" type="number" value="${inp.target}"
                        class="w-24 bg-canvas border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500" />
                </label>
                <button id="btnRunTrace" type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition">
                    Trace
                </button>
            `;
            const trigger = () => {
                const parsedNums = parseCsvInts(document.getElementById("inpBsNums").value, [2, 5, 8, 12, 16, 23, 38, 56, 72]);
                parsedNums.sort((a, b) => a - b);
                document.getElementById("inpBsNums").value = parsedNums.join(", ");
                const t = parseInt(document.getElementById("inpBsTarget").value, 10);
                currentInputs["binary-search"] = { nums: parsedNums, target: isNaN(t) ? 23 : t };
                executeCurrentProblem(true);
            };
            document.getElementById("btnRunTrace").addEventListener("click", trigger);
            return;
        }

        if (problemId === "two-sum") {
            container.innerHTML = `
                <div class="inline-flex rounded-lg bg-canvas border border-slate-700 p-0.5 text-xs font-mono">
                    <button type="button" id="btnTwoSumHash" class="px-2.5 py-1 rounded ${inp.mode === "hashmap" ? "bg-blue-600 text-white" : "text-slate-400"}">
                        HashMap O(n)
                    </button>
                    <button type="button" id="btnTwoSumBrute" class="px-2.5 py-1 rounded ${inp.mode === "bruteforce" ? "bg-blue-600 text-white" : "text-slate-400"}">
                        Brute Force O(n²)
                    </button>
                </div>
                <label class="flex items-center gap-2 text-xs font-mono text-slate-300 flex-1 min-w-[180px]">
                    <span>nums =</span>
                    <input id="inpTsNums" type="text" value="${inp.nums.join(", ")}"
                        class="flex-1 bg-canvas border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500" />
                </label>
                <label class="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <span>target =</span>
                    <input id="inpTsTarget" type="number" value="${inp.target}"
                        class="w-24 bg-canvas border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500" />
                </label>
                <button id="btnRunTrace" type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition">
                    Trace
                </button>
            `;
            const applyAndRun = (newMode) => {
                const parsedNums = parseCsvInts(document.getElementById("inpTsNums").value, [2, 7, 11, 15]);
                const t = parseInt(document.getElementById("inpTsTarget").value, 10);
                currentInputs["two-sum"] = {
                    nums: parsedNums,
                    target: isNaN(t) ? 9 : t,
                    mode: newMode || currentInputs["two-sum"].mode
                };
                renderInputControls("two-sum");
                executeCurrentProblem(true);
            };
            document.getElementById("btnTwoSumHash").addEventListener("click", () => applyAndRun("hashmap"));
            document.getElementById("btnTwoSumBrute").addEventListener("click", () => applyAndRun("bruteforce"));
            document.getElementById("btnRunTrace").addEventListener("click", () => applyAndRun());
        }
    }

    function parseCsvInts(raw, fallback) {
        const nums = String(raw || "")
            .split(/[,\s]+/)
            .map(s => parseInt(s.trim(), 10))
            .filter(n => !isNaN(n));
        return nums.length >= 2 ? nums.slice(0, 12) : fallback;
    }

    async function executeCurrentProblem(saveHistory) {
        const payload = Object.assign({}, currentInputs[currentProblemId], { saveHistory });
        const trace = await window.CodeTraceAPI.runTrace(currentProblemId, payload);

        const variantKey = (currentProblemId === "two-sum") ? (payload.mode || "hashmap") : "default";
        const problem = problemsById[currentProblemId];
        if (problem) {
            const lines = (problem.codeVariants && problem.codeVariants[variantKey]) || [];
            const tips = (problem.lineTooltips && problem.lineTooltips[variantKey]) || {};
            const firstLine = (trace.steps && trace.steps[0]) ? trace.steps[0].activeLine : 1;
            window.CodeViewer.render(lines, tips, firstLine, FILE_NAMES[currentProblemId]);
        }

        const pill = document.getElementById("resultSummaryPill");
        if (pill) pill.textContent = trace.resultSummary || "Done";

        window.PlaybackControls.loadSteps(trace.steps || []);
        if (saveHistory) {
            window.HistoryDrawer.refresh();
        }
    }

    async function handleHistoryReplay(record) {
        try {
            const parsed = JSON.parse(record.inputJson);
            currentInputs[record.problemId] = parsed;
            setWorkspaceMode("visualizer");
            await selectProblem(record.problemId, false);
        } catch (err) {
            await selectProblem(record.problemId, false);
        }
    }

    document.addEventListener("DOMContentLoaded", bootstrap);
})();
