/**
 * Manages the SQL Execution History slide-over drawer.
 * Displays past traces persisted in the SQL database and lets users replay or delete them.
 */
window.HistoryDrawer = (function () {
    let onReplayCallback = null;

    function init(onReplay) {
        onReplayCallback = onReplay;

        document.getElementById("btnToggleHistory").addEventListener("click", openDrawer);
        document.getElementById("btnCloseHistory").addEventListener("click", closeDrawer);
        document.getElementById("historyBackdrop").addEventListener("click", closeDrawer);
        document.getElementById("btnClearHistory").addEventListener("click", async () => {
            await window.CodeTraceAPI.clearHistory();
            await refresh();
        });
    }

    function openDrawer() {
        document.getElementById("historyDrawer").classList.remove("translate-x-full");
        document.getElementById("historyBackdrop").classList.remove("hidden");
        refresh();
    }

    function closeDrawer() {
        document.getElementById("historyDrawer").classList.add("translate-x-full");
        document.getElementById("historyBackdrop").classList.add("hidden");
    }

    async function refresh() {
        const records = await window.CodeTraceAPI.fetchHistory();
        const badge = document.getElementById("historyCountBadge");
        if (badge) badge.textContent = records.length;

        const listEl = document.getElementById("historyList");
        if (!listEl) return;

        if (!window.CodeTraceAPI.getOnlineStatus()) {
            listEl.innerHTML = `
                <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs leading-relaxed">
                    <strong>Java + SQL backend is offline.</strong><br/>
                    Run <code class="font-mono bg-black/40 px-1 py-0.5 rounded">mvn spring-boot:run</code>
                    and open <code class="font-mono bg-black/40 px-1 py-0.5 rounded">http://localhost:8080</code>
                    to persist execution history in SQL.
                </div>
            `;
            return;
        }

        if (records.length === 0) {
            listEl.innerHTML = `
                <div class="text-center py-10 text-slate-500 text-sm">
                    No runs recorded in SQL yet.<br/>Change an input to save your first trace!
                </div>
            `;
            return;
        }

        listEl.innerHTML = records.map(rec => `
            <div class="p-3.5 rounded-xl bg-canvas border border-slate-800 hover:border-slate-700 transition">
                <div class="flex items-start justify-between gap-2">
                    <div>
                        <div class="text-sm font-semibold text-white">${rec.problemTitle}</div>
                        <div class="text-xs font-mono text-blue-300 mt-0.5">${rec.inputSummary}</div>
                    </div>
                    <button type="button" data-delete-id="${rec.id}"
                        class="text-xs text-slate-500 hover:text-rose-400 px-1.5 py-0.5 rounded" title="Delete from SQL">
                        &#10005;
                    </button>
                </div>
                <div class="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-800/80 text-[11px]">
                    <span class="text-emerald-300 font-mono">${rec.resultSummary} (${rec.totalSteps} steps)</span>
                    <button type="button" data-replay-id="${rec.id}"
                        class="px-2.5 py-1 rounded-md bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white font-semibold transition">
                        Replay
                    </button>
                </div>
                <div class="text-[10px] text-slate-500 font-mono mt-1.5">${rec.executedAt}</div>
            </div>
        `).join("");

        listEl.querySelectorAll("[data-delete-id]").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.getAttribute("data-delete-id");
                await window.CodeTraceAPI.deleteHistoryItem(id);
                await refresh();
            });
        });

        listEl.querySelectorAll("[data-replay-id]").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = Number(btn.getAttribute("data-replay-id"));
                const match = records.find(r => r.id === id);
                if (match && onReplayCallback) {
                    closeDrawer();
                    onReplayCallback(match);
                }
            });
        });
    }

    return { init, refresh };
})();
