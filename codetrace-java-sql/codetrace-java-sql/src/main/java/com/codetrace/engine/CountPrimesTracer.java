package com.codetrace.engine;

import com.codetrace.model.Step;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
public class CountPrimesTracer {

    public List<Step> generateSteps(int rawN) {
        int n = Math.max(3, Math.min(30, rawN));
        List<Step> steps = new ArrayList<>();

        boolean[] primes = new boolean[n + 1];
        String[] statuses = new String[n + 1];
        Arrays.fill(statuses, "default");

        // Step 1: Allocate array
        steps.add(buildStep(
            2,
            vars("n", n),
            List.of("n"),
            primes, statuses, null, null, 0, n,
            "Allocate boolean[] primes of size " + (n + 1) + " (indices 0 through " + n + "). In Java, booleans default to false.",
            "Setup"
        ));

        // Step 2: Arrays.fill(primes, true)
        Arrays.fill(primes, true);
        for (int k = 0; k <= n; k++) {
            statuses[k] = (k == n) ? "skipped" : "default";
        }
        steps.add(buildStep(
            3,
            vars("n", n),
            List.of(),
            primes, statuses, null, null, 0, n,
            "Arrays.fill(primes, true) assumes every number is prime until proven otherwise. Notice index " + n + " is outside '< n'.",
            "Setup"
        ));

        // Step 3: Mark 0 and 1 false
        primes[0] = false;
        primes[1] = false;
        statuses[0] = "eliminated";
        statuses[1] = "eliminated";
        steps.add(buildStep(
            4,
            vars("n", n),
            List.of(),
            primes, statuses, null, null, 0, n,
            "Mark primes[0] and primes[1] as false because 0 and 1 are not prime numbers.",
            "Setup"
        ));

        // Step 4: count = 0
        int count = 0;
        steps.add(buildStep(
            5,
            vars("n", n, "count", count),
            List.of("count"),
            primes, statuses, null, null, count, n,
            "Initialize count = 0 to track how many prime numbers strictly less than " + n + " we confirm.",
            "Setup"
        ));

        // Main Sieve loop
        for (int i = 2; i < n; i++) {
            steps.add(buildStep(
                7,
                vars("n", n, "i", i, "count", count),
                List.of("i"),
                primes, statuses, i, null, count, n,
                "Check primes[" + i + "] which is currently " + primes[i] + ".",
                "Checking"
            ));

            if (primes[i]) {
                count++;
                statuses[i] = "found";
                steps.add(buildStep(
                    8,
                    vars("n", n, "i", i, "count", count),
                    List.of("count"),
                    primes, statuses, i, null, count, n,
                    i + " is still true, so " + i + " is a confirmed PRIME! Increment count to " + count + ".",
                    "Prime Found"
                ));

                for (int j = 2 * i; j < n; j = j + i) {
                    boolean wasAlreadyFalse = !primes[j];
                    primes[j] = false;
                    statuses[j] = "eliminated";

                    String msg = wasAlreadyFalse
                        ? "j = " + j + " (multiple of " + i + ") was already marked false earlier. Keep it crossed out."
                        : "Cross out j = " + j + " (" + (j / i) + " x " + i + ") by setting primes[" + j + "] = false because it is divisible by " + i + ".";

                    steps.add(buildStep(
                        10,
                        vars("n", n, "i", i, "j", j, "count", count),
                        List.of("j"),
                        primes, statuses, i, j, count, n,
                        msg,
                        "Crossing Out"
                    ));
                }
            } else {
                steps.add(buildStep(
                    7,
                    vars("n", n, "i", i, "count", count),
                    List.of(),
                    primes, statuses, i, null, count, n,
                    "Skip i = " + i + " because primes[" + i + "] is already false (it was eliminated by a smaller prime).",
                    "Skipping"
                ));
            }
        }

        // Final step
        steps.add(buildStep(
            14,
            vars("n", n, "count", count),
            List.of("count"),
            primes, statuses, null, null, count, n,
            "Finished! There are " + count + " prime numbers strictly less than " + n + ". Return count = " + count + ".",
            "Result"
        ));

        return steps;
    }

    private Step buildStep(int line,
                           Map<String, Object> variables,
                           List<String> changedVars,
                           boolean[] primes,
                           String[] statuses,
                           Integer pointerI,
                           Integer pointerJ,
                           int count,
                           int n,
                           String narration,
                           String phase) {
        List<Map<String, Object>> cells = new ArrayList<>();
        for (int idx = 0; idx < primes.length; idx++) {
            Map<String, Object> cell = new LinkedHashMap<>();
            cell.put("index", idx);
            cell.put("value", primes[idx]);
            String status = statuses[idx];
            if (pointerJ != null && idx == pointerJ) {
                status = "eliminated";
            } else if (pointerI != null && idx == pointerI && !"found".equals(status) && !"eliminated".equals(status)) {
                status = "active";
            }
            cell.put("status", status);
            cells.add(cell);
        }

        Map<String, Object> visual = new LinkedHashMap<>();
        visual.put("type", "sieve");
        visual.put("n", n);
        visual.put("count", count);
        visual.put("i", pointerI);
        visual.put("j", pointerJ);
        visual.put("cells", cells);

        return new Step(line, variables, changedVars, visual, narration, phase);
    }

    private Map<String, Object> vars(Object... pairs) {
        Map<String, Object> map = new LinkedHashMap<>();
        for (int k = 0; k < pairs.length; k += 2) {
            map.put((String) pairs[k], pairs[k + 1]);
        }
        return map;
    }
}
