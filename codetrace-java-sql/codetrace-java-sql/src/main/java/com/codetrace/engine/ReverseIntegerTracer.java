package com.codetrace.engine;

import com.codetrace.model.Step;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
public class ReverseIntegerTracer {

    public List<Step> generateSteps(int inputX) {
        List<Step> steps = new ArrayList<>();
        int x = inputX;
        int result = 0;
        List<String> poppedHistory = new ArrayList<>();

        // Step 1: Initialize result = 0
        steps.add(buildStep(
            2,
            vars("x", x, "result", result),
            List.of("x", "result"),
            x, result, null, "idle", poppedHistory, false,
            "Start with x = " + x + " and initialize result = 0 to hold our reversed digits.",
            "Setup"
        ));

        int guardSteps = 0;
        while (x != 0 && guardSteps < 20) {
            guardSteps++;
            // Check while condition
            steps.add(buildStep(
                3,
                vars("x", x, "result", result),
                List.of(),
                x, result, null, "checking", poppedHistory, false,
                "Check while (x != 0): x is " + x + ", which is not 0, so enter the loop.",
                "Checking"
            ));

            // Extract lastDigit
            int lastDigit = x % 10;
            steps.add(buildStep(
                4,
                vars("x", x, "lastDigit", lastDigit, "result", result),
                List.of("lastDigit"),
                x, result, lastDigit, "extracting", poppedHistory, false,
                "Pop the rightmost digit using modulo: lastDigit = " + x + " % 10 = " + lastDigit + ".",
                "Extract Digit"
            ));

            // Overflow check
            boolean willOverflow = (result > Integer.MAX_VALUE / 10)
                || (result == Integer.MAX_VALUE / 10 && lastDigit > 7)
                || (result < Integer.MIN_VALUE / 10)
                || (result == Integer.MIN_VALUE / 10 && lastDigit < -8);

            if (willOverflow) {
                steps.add(buildStep(
                    6,
                    vars("x", x, "lastDigit", lastDigit, "result", 0),
                    List.of("result"),
                    x, 0, lastDigit, "overflow", poppedHistory, true,
                    "Overflow detected! Multiplying " + result + " by 10 would exceed 32-bit int bounds. Return 0.",
                    "Overflow"
                ));
                return steps;
            } else {
                steps.add(buildStep(
                    5,
                    vars("x", x, "lastDigit", lastDigit, "result", result),
                    List.of(),
                    x, result, lastDigit, "safe", poppedHistory, false,
                    "Overflow guard passed: " + result + " * 10 + (" + lastDigit + ") fits safely inside a 32-bit int.",
                    "Safety Check"
                ));
            }

            // Append digit to result
            int prevResult = result;
            result = result * 10 + lastDigit;
            poppedHistory.add(String.valueOf(Math.abs(lastDigit)));

            steps.add(buildStep(
                8,
                vars("x", x, "lastDigit", lastDigit, "result", result),
                List.of("result"),
                x, result, lastDigit, "appending", poppedHistory, false,
                "Shift result left and attach lastDigit: (" + prevResult + " * 10) + (" + lastDigit + ") = " + result + ".",
                "Build Result"
            ));

            // Shrink x
            int prevX = x;
            x = x / 10;
            steps.add(buildStep(
                9,
                vars("x", x, "lastDigit", lastDigit, "result", result),
                List.of("x"),
                x, result, lastDigit, "shrinking", poppedHistory, false,
                "Chop off the last digit using integer division: " + prevX + " / 10 = " + x + ".",
                "Shrink Input"
            ));
        }

        // Loop exit check
        steps.add(buildStep(
            3,
            vars("x", x, "result", result),
            List.of(),
            x, result, null, "done-check", poppedHistory, false,
            "Check while (x != 0): x is now 0, so all digits have been processed. Exit the loop.",
            "Checking"
        ));

        // Final Return
        steps.add(buildStep(
            11,
            vars("x", x, "result", result),
            List.of("result"),
            x, result, null, "found", poppedHistory, false,
            "Reversal complete! Return result = " + result + ".",
            "Result"
        ));

        return steps;
    }

    private Step buildStep(int line,
                           Map<String, Object> variables,
                           List<String> changedVars,
                           int x,
                           int result,
                           Integer lastDigit,
                           String action,
                           List<String> poppedHistory,
                           boolean overflow,
                           String narration,
                           String phase) {
        Map<String, Object> visual = new LinkedHashMap<>();
        visual.put("type", "reverse");
        visual.put("x", x);
        visual.put("result", result);
        visual.put("lastDigit", lastDigit);
        visual.put("action", action);
        visual.put("overflow", overflow);
        visual.put("xDigits", toDigitList(x));
        visual.put("resultDigits", toDigitList(result));
        visual.put("isNegativeX", x < 0);
        visual.put("isNegativeResult", result < 0);
        visual.put("poppedHistory", new ArrayList<>(poppedHistory));

        return new Step(line, variables, changedVars, visual, narration, phase);
    }

    private List<String> toDigitList(int val) {
        String s = String.valueOf(Math.abs((long) val));
        List<String> digits = new ArrayList<>();
        for (char c : s.toCharArray()) {
            digits.add(String.valueOf(c));
        }
        return digits;
    }

    private Map<String, Object> vars(Object... pairs) {
        Map<String, Object> map = new LinkedHashMap<>();
        for (int k = 0; k < pairs.length; k += 2) {
            map.put((String) pairs[k], pairs[k + 1]);
        }
        return map;
    }
}
