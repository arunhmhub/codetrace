package com.codetrace.controller;

import com.codetrace.engine.BinarySearchTracer;
import com.codetrace.engine.CountPrimesTracer;
import com.codetrace.engine.ReverseIntegerTracer;
import com.codetrace.engine.TwoSumTracer;
import com.codetrace.model.Step;
import com.codetrace.model.TraceResponse;
import com.codetrace.repository.ExecutionHistoryRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/trace")
@CrossOrigin(origins = "*")
public class TraceController {

    private final CountPrimesTracer countPrimesTracer;
    private final ReverseIntegerTracer reverseIntegerTracer;
    private final BinarySearchTracer binarySearchTracer;
    private final TwoSumTracer twoSumTracer;
    private final ExecutionHistoryRepository historyRepository;
    private final ObjectMapper objectMapper;

    public TraceController(CountPrimesTracer countPrimesTracer,
                           ReverseIntegerTracer reverseIntegerTracer,
                           BinarySearchTracer binarySearchTracer,
                           TwoSumTracer twoSumTracer,
                           ExecutionHistoryRepository historyRepository,
                           ObjectMapper objectMapper) {
        this.countPrimesTracer = countPrimesTracer;
        this.reverseIntegerTracer = reverseIntegerTracer;
        this.binarySearchTracer = binarySearchTracer;
        this.twoSumTracer = twoSumTracer;
        this.historyRepository = historyRepository;
        this.objectMapper = objectMapper;
    }

    @PostMapping("/{problemId}")
    public TraceResponse runTrace(@PathVariable String problemId,
                                  @RequestBody(required = false) Map<String, Object> payload) {
        Map<String, Object> body = (payload != null) ? payload : Map.of();
        boolean saveHistory = !Boolean.FALSE.equals(body.get("saveHistory"));

        switch (problemId) {
            case "count-primes": {
                int n = parseInt(body.get("n"), 10);
                n = Math.max(3, Math.min(30, n));
                List<Step> steps = countPrimesTracer.generateSteps(n);
                Object countVal = steps.get(steps.size() - 1).getVariables().get("count");
                String inputSummary = "n = " + n;
                String resultSummary = countVal + " primes found";
                if (saveHistory) {
                    saveRecord("count-primes", "Count Primes", "default", Map.of("n", n), inputSummary, resultSummary, steps.size());
                }
                return new TraceResponse("count-primes", "default", inputSummary, resultSummary, steps);
            }

            case "reverse-integer": {
                int x = parseInt(body.get("x"), 1234);
                List<Step> steps = reverseIntegerTracer.generateSteps(x);
                Object resVal = steps.get(steps.size() - 1).getVariables().get("result");
                String inputSummary = "x = " + x;
                String resultSummary = "Reversed = " + resVal;
                if (saveHistory) {
                    saveRecord("reverse-integer", "Reverse Integer", "default", Map.of("x", x), inputSummary, resultSummary, steps.size());
                }
                return new TraceResponse("reverse-integer", "default", inputSummary, resultSummary, steps);
            }

            case "binary-search": {
                int[] nums = parseIntArray(body.get("nums"), new int[]{2, 5, 8, 12, 16, 23, 38, 56, 72});
                Arrays.sort(nums);
                int target = parseInt(body.get("target"), 23);
                List<Step> steps = binarySearchTracer.generateSteps(nums, target);
                Object foundIdx = steps.get(steps.size() - 1).getVisualState().get("foundIndex");
                String inputSummary = "nums=" + Arrays.toString(nums) + ", target=" + target;
                String resultSummary = (foundIdx != null && !foundIdx.equals(-1))
                    ? "Found at index " + foundIdx
                    : "Not found (-1)";
                if (saveHistory) {
                    saveRecord("binary-search", "Binary Search", "default",
                        Map.of("nums", nums, "target", target), inputSummary, resultSummary, steps.size());
                }
                return new TraceResponse("binary-search", "default", inputSummary, resultSummary, steps);
            }

            case "two-sum": {
                int[] nums = parseIntArray(body.get("nums"), new int[]{2, 7, 11, 15});
                int target = parseInt(body.get("target"), 9);
                String mode = body.get("mode") != null ? String.valueOf(body.get("mode")) : "hashmap";
                List<Step> steps = twoSumTracer.generateSteps(nums, target, mode);
                Object pairObj = steps.get(steps.size() - 1).getVisualState().get("foundPair");
                String resultSummary = (pairObj instanceof int[])
                    ? "Pair indices " + Arrays.toString((int[]) pairObj)
                    : "No pair found";
                String inputSummary = "nums=" + Arrays.toString(nums) + ", target=" + target + " (" + mode + ")";
                if (saveHistory) {
                    saveRecord("two-sum", "Two Sum", mode,
                        Map.of("nums", nums, "target", target, "mode", mode), inputSummary, resultSummary, steps.size());
                }
                return new TraceResponse("two-sum", mode, inputSummary, resultSummary, steps);
            }

            default:
                throw new IllegalArgumentException("Unknown problemId: " + problemId);
        }
    }

    private void saveRecord(String problemId, String title, String mode,
                            Map<String, Object> inputObj, String inputSummary,
                            String resultSummary, int totalSteps) {
        try {
            String json = objectMapper.writeValueAsString(inputObj);
            historyRepository.save(problemId, title, mode, json, inputSummary, resultSummary, totalSteps);
        } catch (Exception ignored) {
            // Do not fail algorithm execution if history logging encounters an issue
        }
    }

    private int parseInt(Object val, int fallback) {
        if (val == null) return fallback;
        if (val instanceof Number) return ((Number) val).intValue();
        try {
            return Integer.parseInt(String.valueOf(val).trim());
        } catch (NumberFormatException e) {
            return fallback;
        }
    }

    private int[] parseIntArray(Object val, int[] fallback) {
        if (val == null) return fallback;
        if (val instanceof List<?> list) {
            int[] arr = new int[list.size()];
            int count = 0;
            for (Object item : list) {
                try {
                    arr[count++] = (item instanceof Number)
                        ? ((Number) item).intValue()
                        : Integer.parseInt(String.valueOf(item).trim());
                } catch (NumberFormatException ignored) {
                }
            }
            return count > 0 ? Arrays.copyOf(arr, count) : fallback;
        }
        String raw = String.valueOf(val);
        String[] parts = raw.split("[,\\s]+");
        int[] arr = new int[parts.length];
        int count = 0;
        for (String p : parts) {
            if (!p.isBlank()) {
                try {
                    arr[count++] = Integer.parseInt(p.trim());
                } catch (NumberFormatException ignored) {
                }
            }
        }
        return count > 0 ? Arrays.copyOf(arr, count) : fallback;
    }
}
