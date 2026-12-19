/**
 * Renders the animated visual canvas + variable watch cards for all 4 algorithms.
 */
window.CodeTraceVisualizers = (function () {

    function renderStep(step) {
        if (!step) return;

        // 1. Update Phase & Narration
        const phaseEl = document.getElementById("phaseBadge");
        if (phaseEl) {
            phaseEl.textContent = step.phase || "Running";
            phaseEl.className = "px-2.5 py-1 rounded-md text-xs font-semibold border " + phaseColorClass(step.phase);
        }

        const narrationEl = document.getElementById("narrationText");
        if (narrationEl) {
            narrationEl.textContent = step.narration || "";
        }

        // 2. Render Live Variable Watch
        renderVariables(step.variables || {}, step.changedVariables || []);

        // 3. Render Visual Stage based on visualState.type
        const canvas = document.getElementById("visualCanvas");
        if (!canvas || !step.visualState) return;

        const vs = step.visualState;
        switch (vs.type) {
            case "sieve":
                canvas.innerHTML = renderSieve(vs);
                break;
            case "reverse":
                canvas.innerHTML = renderReverse(vs);
                break;
            case "binary-search":
                canvas.innerHTML = renderBinarySearch(vs);
                break;
            case "two-sum":
                canvas.innerHTML = renderTwoSum(vs);
                break;
            default:
                canvas.innerHTML = `<div class="text-slate-400 text-sm">No visual state available.</div>`;
        }
    }

    function phaseColorClass(phase) {
        const p = (phase || "").toLowerCase();
        if (p.includes("result") || p.includes("found")) {
            return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
        }
        if (p.includes("cross") || p.includes("overflow") || p.includes("not found")) {
            return "bg-rose-500/15 text-rose-300 border-rose-500/30";
        }
        if (p.includes("check") || p.includes("extract") || p.includes("narrow")) {
            return "bg-amber-500/15 text-amber-300 border-amber-500/30";
        }
        return "bg-blue-500/15 text-blue-300 border-blue-500/30";
    }

    function renderVariables(variables, changedList) {
        const container = document.getElementById("variableWatch");
        if (!container) return;

        const entries = Object.entries(variables);
        if (entries.length === 0) {
            container.innerHTML = `<span class="text-xs text-slate-500 font-mono">No active variables yet.</span>`;
            return;
        }

        const changedSet = new Set(changedList || []);
        container.innerHTML = entries.map(([key, val]) => {
            const isChanged = changedSet.has(key);
            return `
                <div class="px-3 py-2 rounded-xl bg-canvas border border-slate-800 flex items-center gap-2.5 font-mono text-xs ${isChanged ? "var-changed" : ""}">
                    <span class="text-slate-400">${key}</span>
                    <span class="text-slate-600">=</span>
                    <span class="text-sm font-bold ${isChanged ? "text-blue-300" : "text-white"}">${val}</span>
                </div>
            `;
        }).join("");
    }

    // --------------------------------------------------------------------------
    // 1. COUNT PRIMES (SIEVE OF ERATOSTHENES)
    // --------------------------------------------------------------------------
    function renderSieve(vs) {
        const cellsHtml = (vs.cells || []).map(cell => {
            const isI = vs.i === cell.index;
            const isJ = vs.j === cell.index;

            let boxStyle = "bg-canvas border-slate-700 text-slate-200";
            let valStyle = "text-slate-400";
            let strike = "";

            if (cell.status === "found") {
                boxStyle = "bg-emerald-500/15 border-emerald-500 text-emerald-200 array-cell-found";
                valStyle = "text-emerald-300 font-semibold";
            } else if (cell.status === "eliminated") {
                boxStyle = "bg-rose-500/10 border-rose-500/40 text-rose-300/70 array-cell-eliminated";
                valStyle = "text-rose-400/70";
                strike = "line-through";
            } else if (cell.status === "skipped") {
                boxStyle = "bg-slate-900/60 border-slate-800 text-slate-600 opacity-50";
                valStyle = "text-slate-600";
            } else if (cell.status === "active") {
                boxStyle = "bg-blue-500/20 border-blue-400 text-blue-100 array-cell-active";
                valStyle = "text-blue-300";
            }

            const pointers = [];
            if (isI) pointers.push(`<span class="pointer-badge px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-mono font-bold">i</span>`);
            if (isJ) pointers.push(`<span class="pointer-badge px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[10px] font-mono font-bold">j</span>`);

            return `
                <div class="flex flex-col items-center gap-1">
                    <div class="h-5 flex items-center gap-1">${pointers.join("")}</div>
                    <div class="array-cell w-14 sm:w-16 py-2 rounded-xl border ${boxStyle} flex flex-col items-center justify-center">
                        <span class="font-mono text-base font-bold ${strike}">${cell.index}</span>
                        <span class="font-mono text-[10px] ${valStyle}">${cell.value ? "true" : "false"}</span>
                    </div>
                </div>
            `;
        }).join("");

        return `
            <div class="flex items-center justify-between mb-4">
                <div class="text-xs text-slate-400 font-mono">boolean[] primes (indices 0 .. ${vs.n})</div>
                <div class="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold">
                    Confirmed Primes: ${vs.count}
                </div>
            </div>
            <div class="flex flex-wrap gap-2 justify-center sm:justify-start">
                ${cellsHtml}
            </div>
        `;
    }

    // --------------------------------------------------------------------------
    // 2. REVERSE INTEGER
    // --------------------------------------------------------------------------
    function renderReverse(vs) {
        const renderDigits = (digits, isNeg, highlightLast, colorClass) => {
            const signHtml = isNeg
                ? `<div class="w-10 h-12 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 font-mono text-xl font-bold flex items-center justify-center">-</div>`
                : "";
            const boxes = (digits || ["0"]).map((d, idx, arr) => {
                const isLast = highlightLast && idx === arr.length - 1;
                return `
                    <div class="w-12 h-14 rounded-xl border font-mono text-2xl font-bold flex items-center justify-center transition-all
                        ${isLast ? colorClass + " digit-pop scale-105" : "bg-canvas border-slate-700 text-slate-100"}">
                        ${d}
                    </div>
                `;
            }).join("");
            return signHtml + boxes;
        };

        const extracting = vs.action === "extracting" || vs.action === "safe";
        const appending = vs.action === "appending" || vs.action === "found";

        return `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5 items-center py-2">
                <!-- Input x -->
                <div class="bg-canvas/70 border border-slate-800 rounded-2xl p-4 flex flex-col items-center">
                    <div class="text-xs font-mono text-blue-400 mb-3">Remaining x</div>
                    <div class="flex items-center gap-1.5 flex-wrap justify-center">
                        ${renderDigits(vs.xDigits, vs.isNegativeX, extracting, "bg-blue-500/20 border-blue-400 text-blue-200")}
                    </div>
                    <div class="text-[11px] font-mono text-slate-500 mt-3">x = ${vs.x}</div>
                </div>

                <!-- Popped Digit Pipeline -->
                <div class="flex flex-col items-center justify-center gap-2">
                    <div class="text-[11px] font-mono text-amber-400 uppercase tracking-wider">lastDigit = x % 10</div>
                    <div class="w-16 h-16 rounded-2xl border-2 flex items-center justify-center font-mono text-2xl font-bold
                        ${vs.lastDigit !== null && vs.lastDigit !== undefined
                            ? "bg-amber-500/20 border-amber-400 text-amber-300 digit-pop shadow-lg shadow-amber-500/20"
                            : "bg-canvas border-dashed border-slate-700 text-slate-600"}">
                        ${vs.lastDigit !== null && vs.lastDigit !== undefined ? vs.lastDigit : "?"}
                    </div>
                    <div class="text-xs font-mono text-slate-400">
                        ${vs.overflow ? '<span class="text-rose-400 font-bold">32-bit Overflow!</span>' : "x / 10 &rarr; shift &rarr;"}
                    </div>
                </div>

                <!-- Output result -->
                <div class="bg-canvas/70 border ${vs.action === "found" ? "border-emerald-500/60" : "border-slate-800"} rounded-2xl p-4 flex flex-col items-center">
                    <div class="text-xs font-mono text-emerald-400 mb-3">Reversed result</div>
                    <div class="flex items-center gap-1.5 flex-wrap justify-center">
                        ${renderDigits(vs.resultDigits, vs.isNegativeResult, appending, "bg-emerald-500/20 border-emerald-400 text-emerald-200")}
                    </div>
                    <div class="text-[11px] font-mono text-slate-500 mt-3">result = ${vs.result}</div>
                </div>
            </div>
        `;
    }

    // --------------------------------------------------------------------------
    // 3. BINARY SEARCH
    // --------------------------------------------------------------------------
    function renderBinarySearch(vs) {
        const cellsHtml = (vs.cells || []).map(cell => {
            const tags = [];
            if (vs.left === cell.index) tags.push(`<span class="pointer-badge px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-mono font-bold">L</span>`);
            if (vs.mid === cell.index) tags.push(`<span class="pointer-badge px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[10px] font-mono font-bold">M</span>`);
            if (vs.right === cell.index) tags.push(`<span class="pointer-badge px-1.5 py-0.5 rounded bg-purple-600 text-white text-[10px] font-mono font-bold">R</span>`);

            let style = "bg-canvas border-slate-700 text-slate-100";
            if (cell.status === "found") {
                style = "bg-emerald-500/20 border-emerald-400 text-emerald-200 array-cell-found";
            } else if (cell.status === "active") {
                style = "bg-amber-500/20 border-amber-400 text-amber-200 array-cell-active";
            } else if (cell.status === "eliminated") {
                style = "bg-slate-900/50 border-slate-800 text-slate-600 array-cell-eliminated";
            }

            return `
                <div class="flex flex-col items-center gap-1.5">
                    <div class="h-5 flex items-center gap-1">${tags.join("")}</div>
                    <div class="array-cell w-14 h-14 sm:w-16 sm:h-16 rounded-xl border ${style} flex flex-col items-center justify-center">
                        <span class="font-mono text-lg font-bold">${cell.value}</span>
                    </div>
                    <span class="font-mono text-[11px] text-slate-500">[${cell.index}]</span>
                </div>
            `;
        }).join("");

        return `
            <div class="flex items-center justify-between mb-5">
                <div class="text-xs font-mono text-slate-400">Sorted Array (Active Window: [${vs.left} .. ${vs.right}])</div>
                <div class="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 font-mono text-xs font-bold">
                    Target = ${vs.target}
                </div>
            </div>
            <div class="flex flex-wrap gap-2.5 justify-center">
                ${cellsHtml}
            </div>
        `;
    }

    // --------------------------------------------------------------------------
    // 4. TWO SUM (HASHMAP & BRUTE FORCE)
    // --------------------------------------------------------------------------
    function renderTwoSum(vs) {
        const cellsHtml = (vs.cells || []).map(cell => {
            const tags = [];
            if (vs.i === cell.index) tags.push(`<span class="pointer-badge px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-mono font-bold">i</span>`);
            if (vs.j === cell.index) tags.push(`<span class="pointer-badge px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[10px] font-mono font-bold">j</span>`);

            let style = "bg-canvas border-slate-700 text-slate-100";
            if (cell.status === "found") {
                style = "bg-emerald-500/20 border-emerald-400 text-emerald-200 array-cell-found";
            } else if (cell.status === "active") {
                style = "bg-blue-500/20 border-blue-400 text-blue-100 array-cell-active";
            } else if (cell.status === "secondary") {
                style = "bg-amber-500/20 border-amber-400 text-amber-200 array-cell-active";
            } else if (cell.status === "visited") {
                style = "bg-slate-800/60 border-slate-700 text-slate-300";
            }

            return `
                <div class="flex flex-col items-center gap-1.5">
                    <div class="h-5 flex items-center gap-1">${tags.join("")}</div>
                    <div class="array-cell w-14 h-14 sm:w-16 sm:h-16 rounded-xl border ${style} flex items-center justify-center font-mono text-lg font-bold">
                        ${cell.value}
                    </div>
                    <span class="font-mono text-[11px] text-slate-500">idx ${cell.index}</span>
                </div>
            `;
        }).join("");

        let sidePanel = "";
        if (vs.mode === "hashmap") {
            const entries = vs.mapEntries || [];
            const rows = entries.length === 0
                ? `<div class="text-xs font-mono text-slate-500 py-3 text-center">{ empty map }</div>`
                : entries.map(e => `
                    <div class="flex items-center justify-between px-3 py-1.5 rounded-lg font-mono text-xs border transition
                        ${e.highlighted ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 digit-pop" : "bg-canvas border-slate-800 text-slate-300"}">
                        <span>key: <strong>${e.key}</strong></span>
                        <span class="text-slate-500">&rarr;</span>
                        <span>idx: <strong class="text-blue-300">${e.value}</strong></span>
                    </div>
                `).join("");

            sidePanel = `
                <div class="mt-5 bg-canvas/70 border border-slate-800 rounded-xl p-4">
                    <div class="flex items-center justify-between mb-2.5">
                        <span class="text-xs font-mono font-semibold text-purple-300">HashMap&lt;Value, Index&gt;</span>
                        ${vs.complement !== null && vs.complement !== undefined
                            ? `<span class="text-xs font-mono text-amber-300">Looking for: <strong>${vs.complement}</strong></span>`
                            : ""}
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${rows}</div>
                </div>
            `;
        } else if (vs.currentSum !== null && vs.currentSum !== undefined) {
            sidePanel = `
                <div class="mt-5 bg-canvas/70 border border-slate-800 rounded-xl p-3 text-center font-mono text-sm">
                    Current Pair Sum: <strong class="${vs.currentSum === vs.target ? "text-emerald-400" : "text-amber-300"}">${vs.currentSum}</strong>
                    <span class="text-slate-500 mx-2">vs</span>
                    Target: <strong class="text-blue-300">${vs.target}</strong>
                </div>
            `;
        }

        return `
            <div class="flex items-center justify-between mb-4">
                <div class="text-xs font-mono text-slate-400">
                    Mode: <strong class="text-slate-200">${vs.mode === "hashmap" ? "HashMap O(n)" : "Brute Force O(n²)"}</strong>
                </div>
                <div class="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 font-mono text-xs font-bold">
                    Target = ${vs.target}
                </div>
            </div>
            <div class="flex flex-wrap gap-2.5 justify-center">
                ${cellsHtml}
            </div>
            ${sidePanel}
        `;
    }

    return { renderStep };
})();
