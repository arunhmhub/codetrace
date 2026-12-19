/**
 * Local fallback metadata & lightweight step generators ONLY used if someone
 * opens index.html directly without starting the Java + SQL Spring Boot server.
 * When the Java server runs on http://localhost:8080, all traces & SQL history
 * come live from Java + SQL!
 */
window.CodeTraceFallback = (function () {
    const problems = [
        {
            id: "count-primes",
            title: "Count Primes (Sieve of Eratosthenes)",
            category: "Math & Arrays",
            difficulty: "Beginner",
            timeComplexity: "O(n log log n)",
            spaceComplexity: "O(n)",
            analogyTitle: "The Locker Crossing-Out Game",
            analogyText: "Imagine lockers numbered 0 to n, all marked open (true). Lockers 0 and 1 are never prime, so we close them first. Walk down the hallway: whenever you find an open locker i, it is prime! Then close all multiples of i (2i, 3i, 4i...).",
            realWorldSteps: [
                "1. Mark all numbers 2..n-1 as potentially prime (true).",
                "2. Start at i = 2. If primes[i] is true, it is a confirmed prime.",
                "3. Cross out all multiples j = 2*i, 3*i, ... as false.",
                "4. Count all boxes still marked true."
            ],
            codeVariants: {
                default: [
                    "public int countPrimes(int n) {",
                    "    boolean[] primes = new boolean[n + 1];",
                    "    Arrays.fill(primes, true);",
                    "    primes[0] = false; primes[1] = false;",
                    "    int count = 0;",
                    "    for (int i = 2; i < n; i++) {",
                    "        if (primes[i]) {",
                    "            count++;",
                    "            for (int j = 2 * i; j < n; j = j + i) {",
                    "                primes[j] = false;",
                    "            }",
                    "        }",
                    "    }",
                    "    return count;",
                    "}"
                ]
            },
            lineTooltips: {
                default: {
                    1: "Counts all prime numbers strictly less than n.",
                    2: "Creates a boolean array with indices 0 through n.",
                    3: "Assumes every number is prime initially.",
                    4: "0 and 1 are not prime, so mark them false.",
                    5: "Tracks total confirmed primes found.",
                    6: "Loops candidate i from 2 up to n - 1.",
                    7: "If primes[i] is still true, i is prime!",
                    8: "Increment confirmed prime counter.",
                    9: "Loops through multiples of i: 2*i, 3*i...",
                    10: "Crosses out multiple j as false.",
                    14: "Returns total prime count."
                }
            }
        },
        {
            id: "reverse-integer",
            title: "Reverse Integer",
            category: "Math & Digits",
            difficulty: "Beginner",
            timeComplexity: "O(log10 n)",
            spaceComplexity: "O(1)",
            analogyTitle: "Unstacking & Restacking Numbered Plates",
            analogyText: "Peel off the rightmost digit using x % 10, shift result left by multiplying by 10, attach the peeled digit, and chop x using x / 10 until x reaches 0.",
            realWorldSteps: [
                "1. Extract the last digit using x % 10.",
                "2. Check for 32-bit integer overflow before pushing.",
                "3. Shift result left and append: result = result * 10 + lastDigit.",
                "4. Shrink x using integer division: x = x / 10."
            ],
            codeVariants: {
                default: [
                    "public int reverse(int x) {",
                    "    int result = 0;",
                    "    while (x != 0) {",
                    "        int lastDigit = x % 10;",
                    "        if (result > Integer.MAX_VALUE / 10 || result < Integer.MIN_VALUE / 10) {",
                    "            return 0;",
                    "        }",
                    "        result = result * 10 + lastDigit;",
                    "        x = x / 10;",
                    "    }",
                    "    return result;",
                    "}"
                ]
            },
            lineTooltips: {
                default: {
                    2: "Accumulator for the reversed digits.",
                    3: "Keep looping while digits remain in x.",
                    4: "Extract rightmost digit using modulo 10.",
                    5: "Guard against 32-bit integer overflow.",
                    8: "Shift result left and add lastDigit.",
                    9: "Remove rightmost digit from x.",
                    11: "Return reversed integer."
                }
            }
        },
        {
            id: "binary-search",
            title: "Binary Search",
            category: "Searching & Two Pointers",
            difficulty: "Beginner",
            timeComplexity: "O(log n)",
            spaceComplexity: "O(1)",
            analogyTitle: "Finding a Word in a Physical Dictionary",
            analogyText: "Open straight to the middle page. Compare with your target and throw away half the remaining elements on every single step.",
            realWorldSteps: [
                "1. Set left = 0 and right = array length - 1.",
                "2. Check mid = left + (right - left) / 2.",
                "3. If nums[mid] == target, return mid!",
                "4. Otherwise discard the half where target cannot exist."
            ],
            codeVariants: {
                default: [
                    "public int binarySearch(int[] nums, int target) {",
                    "    int left = 0;",
                    "    int right = nums.length - 1;",
                    "    while (left <= right) {",
                    "        int mid = left + (right - left) / 2;",
                    "        if (nums[mid] == target) {",
                    "            return mid;",
                    "        } else if (nums[mid] < target) {",
                    "            left = mid + 1;",
                    "        } else {",
                    "            right = mid - 1;",
                    "        }",
                    "    }",
                    "    return -1;",
                    "}"
                ]
            },
            lineTooltips: {
                default: {
                    2: "Left boundary starts at index 0.",
                    3: "Right boundary starts at last index.",
                    5: "Overflow-safe middle index calculation.",
                    7: "Target found — return mid!",
                    9: "Discard left half.",
                    11: "Discard right half.",
                    14: "Target not found — return -1."
                }
            }
        },
        {
            id: "two-sum",
            title: "Two Sum",
            category: "Arrays & HashMap",
            difficulty: "Beginner",
            timeComplexity: "O(n) HashMap / O(n^2) Brute Force",
            spaceComplexity: "O(n) HashMap / O(1) Brute Force",
            analogyTitle: "The Coat-Check Partner Match",
            analogyText: "With a HashMap notebook, for each number compute the exact partner needed (target - nums[i]). If you already wrote that partner down, instant match!",
            realWorldSteps: [
                "1. Walk through each element nums[i].",
                "2. Compute needed complement = target - nums[i].",
                "3. Check if complement is in the HashMap.",
                "4. If yes return both indices; else save (nums[i] -> i)."
            ],
            codeVariants: {
                hashmap: [
                    "public int[] twoSum(int[] nums, int target) {",
                    "    Map<Integer, Integer> map = new HashMap<>();",
                    "    for (int i = 0; i < nums.length; i++) {",
                    "        int complement = target - nums[i];",
                    "        if (map.containsKey(complement)) {",
                    "            return new int[] { map.get(complement), i };",
                    "        }",
                    "        map.put(nums[i], i);",
                    "    }",
                    "    return new int[] {};",
                    "}"
                ],
                bruteforce: [
                    "public int[] twoSumBruteForce(int[] nums, int target) {",
                    "    for (int i = 0; i < nums.length; i++) {",
                    "        for (int j = i + 1; j < nums.length; j++) {",
                    "            int sum = nums[i] + nums[j];",
                    "            if (sum == target) {",
                    "                return new int[] { i, j };",
                    "            }",
                    "        }",
                    "    }",
                    "    return new int[] {};",
                    "}"
                ]
            },
            lineTooltips: {
                hashmap: {
                    2: "HashMap stores value -> index.",
                    4: "Partner number needed to reach target.",
                    5: "O(1) lookup in HashMap.",
                    6: "Return both matching indices.",
                    8: "Remember current value and index."
                },
                bruteforce: {
                    2: "Outer loop selects first element i.",
                    3: "Inner loop selects second element j > i.",
                    4: "Compute sum of pair.",
                    6: "Match found — return [i, j]."
                }
            }
        }
    ];

    function runOfflineTrace(problemId, payload) {
        if (problemId === "count-primes") {
            const n = Math.max(3, Math.min(30, parseInt(payload.n, 10) || 10));
            const primes = new Array(n + 1).fill(false);
            const statuses = new Array(n + 1).fill("default");
            const steps = [];
            const push = (line, vars, changed, i, j, count, narration, phase) => {
                steps.push({
                    activeLine: line,
                    variables: Object.assign({}, vars),
                    changedVariables: changed,
                    narration,
                    phase,
                    visualState: {
                        type: "sieve", n, count, i, j,
                        cells: primes.map((val, idx) => ({
                            index: idx, value: val,
                            status: j === idx ? "eliminated" : (i === idx && statuses[idx] === "default" ? "active" : statuses[idx])
                        }))
                    }
                });
            };
            primes.fill(true);
            statuses[n] = "skipped";
            push(3, { n }, ["n"], null, null, 0, "Filled primes[] with true (Offline fallback — start Java server for SQL persistence).", "Setup");
            primes[0] = false; primes[1] = false; statuses[0] = "eliminated"; statuses[1] = "eliminated";
            push(4, { n }, [], null, null, 0, "Marked primes[0] and primes[1] as false.", "Setup");
            let count = 0;
            for (let i = 2; i < n; i++) {
                push(7, { n, i, count }, ["i"], i, null, count, `Checking primes[${i}] (${primes[i]}).`, "Checking");
                if (primes[i]) {
                    count++; statuses[i] = "found";
                    push(8, { n, i, count }, ["count"], i, null, count, `${i} is PRIME! count = ${count}.`, "Prime Found");
                    for (let j = 2 * i; j < n; j += i) {
                        primes[j] = false; statuses[j] = "eliminated";
                        push(10, { n, i, j, count }, ["j"], i, j, count, `Crossed out multiple j = ${j}.`, "Crossing Out");
                    }
                }
            }
            push(14, { n, count }, ["count"], null, null, count, `Done! Total primes < ${n}: ${count}.`, "Result");
            return { problemId, mode: "default", inputSummary: `n = ${n}`, resultSummary: `${count} primes found`, totalSteps: steps.length, steps };
        }

        if (problemId === "reverse-integer") {
            let x = parseInt(payload.x, 10);
            if (isNaN(x)) x = 1234;
            let result = 0;
            const steps = [];
            const toDigits = (v) => String(Math.abs(v)).split("");
            const push = (line, vars, changed, lastDigit, action, narration, phase) => {
                steps.push({
                    activeLine: line, variables: Object.assign({}, vars), changedVariables: changed, narration, phase,
                    visualState: {
                        type: "reverse", x, result, lastDigit, action, overflow: false,
                        xDigits: toDigits(x), resultDigits: toDigits(result),
                        isNegativeX: x < 0, isNegativeResult: result < 0
                    }
                });
            };
            push(2, { x, result }, ["x", "result"], null, "idle", `Start with x = ${x}, result = 0.`, "Setup");
            while (x !== 0) {
                const lastDigit = x % 10;
                push(4, { x, lastDigit, result }, ["lastDigit"], lastDigit, "extracting", `Extract lastDigit = ${x} % 10 = ${lastDigit}.`, "Extract Digit");
                result = result * 10 + lastDigit;
                push(8, { x, lastDigit, result }, ["result"], lastDigit, "appending", `Append digit -> result = ${result}.`, "Build Result");
                x = Math.trunc(x / 10);
                push(9, { x, lastDigit, result }, ["x"], lastDigit, "shrinking", `Shrink x -> x = ${x}.`, "Shrink Input");
            }
            push(11, { x, result }, ["result"], null, "found", `Done! Reversed integer is ${result}.`, "Result");
            return { problemId, mode: "default", inputSummary: `x = ${payload.x}`, resultSummary: `Reversed = ${result}`, totalSteps: steps.length, steps };
        }

        if (problemId === "binary-search") {
            const nums = (payload.nums || [2, 5, 8, 12, 16, 23, 38, 56, 72]).slice().sort((a, b) => a - b);
            const target = parseInt(payload.target, 10);
            const tgt = isNaN(target) ? 23 : target;
            let left = 0, right = nums.length - 1;
            const steps = [];
            const push = (line, vars, changed, mid, foundIndex, narration, phase) => {
                steps.push({
                    activeLine: line, variables: Object.assign({}, vars), changedVariables: changed, narration, phase,
                    visualState: {
                        type: "binary-search", target: tgt, left, mid, right, foundIndex,
                        cells: nums.map((v, idx) => ({
                            index: idx, value: v,
                            status: foundIndex === idx ? "found" : (idx < left || idx > right ? "eliminated" : (mid === idx ? "active" : "default"))
                        }))
                    }
                });
            };
            push(3, { target: tgt, left, right }, ["left", "right"], null, null, `Set left = 0, right = ${right}.`, "Setup");
            while (left <= right) {
                const mid = Math.floor(left + (right - left) / 2);
                push(5, { target: tgt, left, mid, right, "nums[mid]": nums[mid] }, ["mid", "nums[mid]"], mid, null, `Check mid = ${mid} (value ${nums[mid]}).`, "Checking");
                if (nums[mid] === tgt) {
                    push(7, { target: tgt, left, mid, right }, ["mid"], mid, mid, `Found target ${tgt} at index ${mid}!`, "Result");
                    return { problemId, mode: "default", inputSummary: `target=${tgt}`, resultSummary: `Found at index ${mid}`, totalSteps: steps.length, steps };
                } else if (nums[mid] < tgt) {
                    left = mid + 1;
                    push(9, { target: tgt, left, mid, right }, ["left"], mid, null, `nums[${mid}] < ${tgt}, move left to ${left}.`, "Narrowing Right");
                } else {
                    right = mid - 1;
                    push(11, { target: tgt, left, mid, right }, ["right"], mid, null, `nums[${mid}] > ${tgt}, move right to ${right}.`, "Narrowing Left");
                }
            }
            push(14, { target: tgt, left, right }, [], null, -1, `Target ${tgt} not found. Return -1.`, "Not Found");
            return { problemId, mode: "default", inputSummary: `target=${tgt}`, resultSummary: "Not found (-1)", totalSteps: steps.length, steps };
        }

        // Two Sum
        const nums = payload.nums || [2, 7, 11, 15];
        const tgt = isNaN(parseInt(payload.target, 10)) ? 9 : parseInt(payload.target, 10);
        const mode = payload.mode === "bruteforce" ? "bruteforce" : "hashmap";
        const steps = [];
        if (mode === "hashmap") {
            const map = new Map();
            const snap = (line, vars, changed, i, comp, pair, hKey, narration, phase) => {
                steps.push({
                    activeLine: line, variables: Object.assign({}, vars), changedVariables: changed, narration, phase,
                    visualState: {
                        type: "two-sum", mode, target: tgt, i, j: null, complement: comp, foundPair: pair,
                        cells: nums.map((v, idx) => ({
                            index: idx, value: v,
                            status: pair && (idx === pair[0] || idx === pair[1]) ? "found" : (i === idx ? "active" : (i !== null && idx < i ? "visited" : "default"))
                        })),
                        mapEntries: Array.from(map.entries()).map(([k, v]) => ({ key: k, value: v, highlighted: hKey === k }))
                    }
                });
            };
            snap(2, { target: tgt, mapSize: 0 }, ["target"], null, null, null, null, "Created empty HashMap.", "Setup");
            for (let i = 0; i < nums.length; i++) {
                const comp = tgt - nums[i];
                snap(4, { target: tgt, i, "nums[i]": nums[i], complement: comp }, ["i", "complement"], i, comp, null, null, `Need complement ${tgt} - ${nums[i]} = ${comp}.`, "Checking");
                if (map.has(comp)) {
                    const m = map.get(comp);
                    snap(6, { target: tgt, i, complement: comp, matchIndex: m }, ["matchIndex"], i, comp, [m, i], comp, `Match found: indices [${m}, ${i}]!`, "Result");
                    return { problemId, mode, inputSummary: `target=${tgt}`, resultSummary: `Pair [${m}, ${i}]`, totalSteps: steps.length, steps };
                }
                map.set(nums[i], i);
                snap(8, { target: tgt, i, mapSize: map.size }, ["mapSize"], i, comp, null, nums[i], `Saved (${nums[i]} -> ${i}) in HashMap.`, "Store in Map");
            }
            snap(10, { target: tgt }, [], null, null, null, null, "No matching pair found.", "Not Found");
        } else {
            const snap = (line, vars, changed, i, j, sum, pair, narration, phase) => {
                steps.push({
                    activeLine: line, variables: Object.assign({}, vars), changedVariables: changed, narration, phase,
                    visualState: {
                        type: "two-sum", mode, target: tgt, i, j, currentSum: sum, foundPair: pair,
                        cells: nums.map((v, idx) => ({
                            index: idx, value: v,
                            status: pair && (idx === pair[0] || idx === pair[1]) ? "found" : (i === idx ? "active" : (j === idx ? "secondary" : "default"))
                        })),
                        mapEntries: []
                    }
                });
            };
            for (let i = 0; i < nums.length; i++) {
                for (let j = i + 1; j < nums.length; j++) {
                    const sum = nums[i] + nums[j];
                    snap(4, { target: tgt, i, j, sum }, ["i", "j", "sum"], i, j, sum, null, `Check ${nums[i]} + ${nums[j]} = ${sum}.`, "Checking");
                    if (sum === tgt) {
                        snap(6, { target: tgt, i, j, sum }, ["sum"], i, j, sum, [i, j], `Found pair [${i}, ${j}]!`, "Result");
                        return { problemId, mode, inputSummary: `target=${tgt}`, resultSummary: `Pair [${i}, ${j}]`, totalSteps: steps.length, steps };
                    }
                }
            }
            snap(10, { target: tgt }, [], null, null, null, null, "No pair found.", "Not Found");
        }
        return { problemId, mode, inputSummary: `target=${tgt}`, resultSummary: "No pair found", totalSteps: steps.length, steps };
    }

    return { problems, runOfflineTrace };
})();
