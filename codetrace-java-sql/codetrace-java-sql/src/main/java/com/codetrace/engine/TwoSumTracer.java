package com.codetrace.engine;

import com.codetrace.model.Step;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
public class TwoSumTracer {

    public List<Step> generateSteps(int[] rawNums, int target, String mode) {
        int[] nums = (rawNums == null || rawNums.length < 2)
            ? new int[]{2, 7, 11, 15}
            : Arrays.copyOf(rawNums, Math.min(rawNums.length, 10));

        if ("bruteforce".equalsIgnoreCase(mode)) {
            return generateBruteForce(nums, target);
        }
        return generateHashMap(nums, target);
    }

    private List<Step> generateHashMap(int[] nums, int target) {
        List<Step> steps = new ArrayList<>();
        Map<Integer, Integer> map = new LinkedHashMap<>();

        steps.add(buildHashMapStep(
            2,
            vars("target", target, "mapSize", 0),
            List.of("target", "mapSize"),
            nums, target, null, null, map, null, null,
            "Create an empty HashMap<Integer, Integer> to remember each visited number mapped to its array index.",
            "Setup"
        ));

        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];

            steps.add(buildHashMapStep(
                4,
                vars("target", target, "i", i, "nums[i]", nums[i], "complement", complement),
                List.of("i", "nums[i]", "complement"),
                nums, target, i, complement, map, null, null,
                "At index i = " + i + " (value " + nums[i] + "), we need complement = " + target + " - " + nums[i] + " = " + complement + ".",
                "Checking"
            ));

            if (map.containsKey(complement)) {
                int matchIdx = map.get(complement);
                steps.add(buildHashMapStep(
                    6,
                    vars("target", target, "i", i, "nums[i]", nums[i], "complement", complement, "matchIndex", matchIdx),
                    List.of("matchIndex"),
                    nums, target, i, complement, map, new int[]{matchIdx, i}, complement,
                    "Match found in HashMap! Key " + complement + " exists at index " + matchIdx + ". Because " + nums[matchIdx] + " + " + nums[i] + " = " + target + ", return [" + matchIdx + ", " + i + "].",
                    "Result"
                ));
                return steps;
            } else {
                steps.add(buildHashMapStep(
                    5,
                    vars("target", target, "i", i, "nums[i]", nums[i], "complement", complement),
                    List.of(),
                    nums, target, i, complement, map, null, null,
                    "Check map.containsKey(" + complement + ") -> false. We haven't seen " + complement + " yet.",
                    "Lookup Miss"
                ));

                map.put(nums[i], i);
                steps.add(buildHashMapStep(
                    8,
                    vars("target", target, "i", i, "nums[i]", nums[i], "mapSize", map.size()),
                    List.of("mapSize"),
                    nums, target, i, complement, map, null, nums[i],
                    "Store (" + nums[i] + " -> index " + i + ") inside the HashMap so future elements can find it in O(1) time.",
                    "Store in Map"
                ));
            }
        }

        steps.add(buildHashMapStep(
            10,
            vars("target", target, "mapSize", map.size()),
            List.of(),
            nums, target, null, null, map, null, null,
            "Reached the end of the array with no matching pair summing to " + target + ". Return empty array [].",
            "Not Found"
        ));

        return steps;
    }

    private List<Step> generateBruteForce(int[] nums, int target) {
        List<Step> steps = new ArrayList<>();

        for (int i = 0; i < nums.length; i++) {
            steps.add(buildBruteStep(
                2,
                vars("target", target, "i", i, "nums[i]", nums[i]),
                List.of("i", "nums[i]"),
                nums, target, i, null, null, null,
                "Outer loop picks first candidate at i = " + i + " (nums[i] = " + nums[i] + ").",
                "Outer Loop"
            ));

            for (int j = i + 1; j < nums.length; j++) {
                int sum = nums[i] + nums[j];
                steps.add(buildBruteStep(
                    4,
                    vars("target", target, "i", i, "j", j, "sum", sum),
                    List.of("j", "sum"),
                    nums, target, i, j, sum, null,
                    "Compare pair (i=" + i + ", j=" + j + "): " + nums[i] + " + " + nums[j] + " = " + sum + " (target is " + target + ").",
                    "Checking"
                ));

                if (sum == target) {
                    steps.add(buildBruteStep(
                        6,
                        vars("target", target, "i", i, "j", j, "sum", sum),
                        List.of("sum"),
                        nums, target, i, j, sum, new int[]{i, j},
                        "Match found! nums[" + i + "] + nums[" + j + "] = " + target + ". Return [" + i + ", " + j + "].",
                        "Result"
                    ));
                    return steps;
                }
            }
        }

        steps.add(buildBruteStep(
            10,
            vars("target", target),
            List.of(),
            nums, target, null, null, null, null,
            "Checked all pairs (i, j) and none summed to " + target + ". Return empty array [].",
            "Not Found"
        ));

        return steps;
    }

    private Step buildHashMapStep(int line,
                                  Map<String, Object> variables,
                                  List<String> changedVars,
                                  int[] nums,
                                  int target,
                                  Integer pointerI,
                                  Integer complement,
                                  Map<Integer, Integer> map,
                                  int[] foundPair,
                                  Integer highlightKey,
                                  String narration,
                                  String phase) {
        List<Map<String, Object>> cells = new ArrayList<>();
        for (int idx = 0; idx < nums.length; idx++) {
            Map<String, Object> cell = new LinkedHashMap<>();
            cell.put("index", idx);
            cell.put("value", nums[idx]);
            String status = "default";
            if (foundPair != null && (idx == foundPair[0] || idx == foundPair[1])) {
                status = "found";
            } else if (pointerI != null && idx == pointerI) {
                status = "active";
            } else if (pointerI != null && idx < pointerI) {
                status = "visited";
            }
            cell.put("status", status);
            cells.add(cell);
        }

        List<Map<String, Object>> mapEntries = new ArrayList<>();
        for (Map.Entry<Integer, Integer> e : map.entrySet()) {
            Map<String, Object> entry = new LinkedHashMap<>();
            entry.put("key", e.getKey());
            entry.put("value", e.getValue());
            entry.put("highlighted", highlightKey != null && highlightKey.equals(e.getKey()));
            mapEntries.add(entry);
        }

        Map<String, Object> visual = new LinkedHashMap<>();
        visual.put("type", "two-sum");
        visual.put("mode", "hashmap");
        visual.put("target", target);
        visual.put("i", pointerI);
        visual.put("j", null);
        visual.put("complement", complement);
        visual.put("foundPair", foundPair);
        visual.put("cells", cells);
        visual.put("mapEntries", mapEntries);

        return new Step(line, variables, changedVars, visual, narration, phase);
    }

    private Step buildBruteStep(int line,
                                Map<String, Object> variables,
                                List<String> changedVars,
                                int[] nums,
                                int target,
                                Integer pointerI,
                                Integer pointerJ,
                                Integer currentSum,
                                int[] foundPair,
                                String narration,
                                String phase) {
        List<Map<String, Object>> cells = new ArrayList<>();
        for (int idx = 0; idx < nums.length; idx++) {
            Map<String, Object> cell = new LinkedHashMap<>();
            cell.put("index", idx);
            cell.put("value", nums[idx]);
            String status = "default";
            if (foundPair != null && (idx == foundPair[0] || idx == foundPair[1])) {
                status = "found";
            } else if (pointerI != null && idx == pointerI) {
                status = "active";
            } else if (pointerJ != null && idx == pointerJ) {
                status = "secondary";
            }
            cell.put("status", status);
            cells.add(cell);
        }

        Map<String, Object> visual = new LinkedHashMap<>();
        visual.put("type", "two-sum");
        visual.put("mode", "bruteforce");
        visual.put("target", target);
        visual.put("i", pointerI);
        visual.put("j", pointerJ);
        visual.put("currentSum", currentSum);
        visual.put("foundPair", foundPair);
        visual.put("cells", cells);
        visual.put("mapEntries", List.of());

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
