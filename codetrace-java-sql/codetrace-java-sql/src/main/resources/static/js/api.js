/**
 * REST API Client connecting the HTML/Tailwind frontend to the Java Spring Boot + SQL backend.
 */
window.CodeTraceAPI = (function () {
    const BASE_URL = (window.location.protocol === "file:")
        ? "http://localhost:8080/api"
        : "/api";

    let isBackendOnline = false;

    function updateStatusPill(online) {
        isBackendOnline = online;
        const dot = document.getElementById("serverStatusDot");
        const text = document.getElementById("serverStatusText");
        if (!dot || !text) return;

        if (online) {
            dot.className = "w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]";
            text.textContent = "Java + SQL Connected";
        } else {
            dot.className = "w-2 h-2 rounded-full bg-amber-400";
            text.textContent = "Offline Preview (Start Java Server)";
        }
    }

    async function fetchProblems() {
        try {
            const res = await fetch(`${BASE_URL}/problems`);
            if (!res.ok) throw new Error("Server returned " + res.status);
            const data = await res.json();
            updateStatusPill(true);
            return data;
        } catch (err) {
            updateStatusPill(false);
            return window.CodeTraceFallback.problems;
        }
    }

    async function runTrace(problemId, payload) {
        try {
            const res = await fetch(`${BASE_URL}/trace/${problemId}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error("Trace failed");
            const data = await res.json();
            updateStatusPill(true);
            return data;
        } catch (err) {
            updateStatusPill(false);
            return window.CodeTraceFallback.runOfflineTrace(problemId, payload);
        }
    }

    async function fetchHistory() {
        try {
            const res = await fetch(`${BASE_URL}/history`);
            if (!res.ok) throw new Error("History failed");
            return await res.json();
        } catch (err) {
            return [];
        }
    }

    async function deleteHistoryItem(id) {
        try {
            await fetch(`${BASE_URL}/history/${id}`, { method: "DELETE" });
        } catch (err) {
            // ignore offline
        }
    }

    async function clearHistory() {
        try {
            await fetch(`${BASE_URL}/history`, { method: "DELETE" });
        } catch (err) {
            // ignore offline
        }
    }

    return {
        fetchProblems,
        runTrace,
        fetchHistory,
        deleteHistoryItem,
        clearHistory,
        getOnlineStatus: () => isBackendOnline
    };
})();
