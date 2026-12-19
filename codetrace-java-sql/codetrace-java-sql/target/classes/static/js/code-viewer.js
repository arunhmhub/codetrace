/**
 * Renders interactive Java code with syntax highlighting, line numbers,
 * active executing line highlight bar, and hover/click beginner tooltips.
 */
window.CodeViewer = (function () {
    const JAVA_KEYWORDS = new Set([
        "public", "private", "int", "boolean", "for", "if", "else",
        "while", "return", "new", "true", "false"
    ]);
    const JAVA_TYPES = new Set([
        "Arrays", "Integer", "Map", "HashMap", "MAX_VALUE", "MIN_VALUE"
    ]);

    let currentLines = [];
    let currentTooltips = {};

    function escapeHtml(str) {
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    function highlightJavaLine(line) {
        const escaped = escapeHtml(line);
        // Tokenize words and numbers cleanly
        return escaped.replace(/\b([A-Za-z_][A-Za-z0-9_]*|\d+)\b/g, function (match) {
            if (/^\d+$/.test(match)) {
                return `<span class="tok-num">${match}</span>`;
            }
            if (JAVA_KEYWORDS.has(match)) {
                return `<span class="tok-kw">${match}</span>`;
            }
            if (JAVA_TYPES.has(match)) {
                return `<span class="tok-type">${match}</span>`;
            }
            return match;
        });
    }

    function render(lines, tooltips, activeLine, fileName) {
        currentLines = lines || [];
        currentTooltips = tooltips || {};

        const fileLabel = document.getElementById("codeFileName");
        if (fileLabel && fileName) {
            fileLabel.textContent = fileName;
        }

        const container = document.getElementById("codeViewer");
        if (!container) return;

        container.innerHTML = currentLines.map((line, idx) => {
            const lineNum = idx + 1;
            const isActive = lineNum === activeLine;
            const hasTip = Boolean(currentTooltips[lineNum]);
            return `
                <div data-line="${lineNum}"
                     class="code-line flex items-start gap-3 px-2.5 py-0.5 rounded-r cursor-pointer ${isActive ? "code-line-active" : ""}">
                    <span class="w-6 text-right select-none text-xs pt-0.5 ${isActive ? "text-blue-400 font-bold" : "text-slate-600"}">
                        ${lineNum}
                    </span>
                    <pre class="flex-1 whitespace-pre text-slate-200 m-0">${highlightJavaLine(line)}</pre>
                    ${hasTip ? `<span class="text-[10px] text-slate-600 select-none pt-0.5">?</span>` : ""}
                </div>
            `;
        }).join("");

        // Show active line tip automatically
        showTooltip(activeLine);

        // Attach hover & click handlers
        container.querySelectorAll(".code-line").forEach(el => {
            const ln = parseInt(el.getAttribute("data-line"), 10);
            el.addEventListener("mouseenter", () => showTooltip(ln));
            el.addEventListener("click", () => showTooltip(ln));
        });
    }

    function setActiveLine(activeLine) {
        const container = document.getElementById("codeViewer");
        if (!container) return;
        container.querySelectorAll(".code-line").forEach(el => {
            const ln = parseInt(el.getAttribute("data-line"), 10);
            const numSpan = el.querySelector("span");
            if (ln === activeLine) {
                el.classList.add("code-line-active");
                if (numSpan) {
                    numSpan.classList.remove("text-slate-600");
                    numSpan.classList.add("text-blue-400", "font-bold");
                }
            } else {
                el.classList.remove("code-line-active");
                if (numSpan) {
                    numSpan.classList.add("text-slate-600");
                    numSpan.classList.remove("text-blue-400", "font-bold");
                }
            }
        });
        showTooltip(activeLine);
    }

    function showTooltip(lineNum) {
        const tipBox = document.getElementById("lineTooltipText");
        if (!tipBox) return;
        const tip = currentTooltips[lineNum];
        tipBox.textContent = tip
            ? `Line ${lineNum}: ${tip}`
            : `Line ${lineNum}: Code block boundary / syntax structure.`;
    }

    return { render, setActiveLine };
})();
