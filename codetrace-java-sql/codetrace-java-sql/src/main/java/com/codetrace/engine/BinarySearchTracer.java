package com.codetrace.engine;

import com.codetrace.model.Step;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
public class BinarySearchTracer {

    public List<Step> generateSteps(int[] rawNums, int target) {
        int[] nums = (rawNums == null || rawNums.length == 0)
            ? new int[]{2, 5, 8, 12, 16, 23, 38, 56, 72}
            : Arrays.copyOf(rawNums, Math.min(rawNums.length, 14));
        Arrays.sort(nums);

        List<Step> steps = new ArrayList<>();
        int left = 0;
        int right = nums.length - 1;

        steps.add(buildStep(
            2,
            vars("target", target, "left", left),
            List.of("left", "target"),
            nums, target, left, null, right, null,
            "Initialize left pointer at index 0. Binary search requires the array to be sorted in ascending order.",
            "Setup"
        ));

        steps.add(buildStep(
            3,
            vars("target", target, "left", left, "right", right),
            List.of("right"),
            nums, target, left, null, right, null,
            "Initialize right pointer at the last index (" + right + "). Active search window is [" + left + " .. " + right + "].",
            "Setup"
        ));

        while (left <= right) {
            int mid = left + (right - left) / 2;
            steps.add(buildStep(
                5,
                vars("target", target, "left", left, "mid", mid, "right", right, "nums[mid]", nums[mid]),
                List.of("mid", "nums[mid]"),
                nums, target, left, mid, right, null,
                "Compute mid = " + left + " + (" + right + " - " + left + ") / 2 = " + mid + ". The middle element is nums[" + mid + "] = " + nums[mid] + ".",
                "Checking"
            ));

            if (nums[mid] == target) {
                steps.add(buildStep(
                    7,
                    vars("target", target, "left", left, "mid", mid, "right", right, "nums[mid]", nums[mid]),
                    List.of("mid"),
                    nums, target, left, mid, right, mid,
                    "Direct hit! nums[" + mid + "] == " + target + ". Return index " + mid + ".",
                    "Result"
                ));
                return steps;
            } else if (nums[mid] < target) {
                int oldLeft = left;
                left = mid + 1;
                steps.add(buildStep(
                    9,
                    vars("target", target, "left", left, "mid", mid, "right", right, "nums[mid]", nums[mid]),
                    List.of("left"),
                    nums, target, left, mid, right, null,
                    "nums[" + mid + "] (" + nums[mid] + ") < target (" + target + "). Discard left half [" + oldLeft + ".." + mid + "] and move left to " + left + ".",
                    "Narrowing Right"
                ));
            } else {
                int oldRight = right;
                right = mid - 1;
                steps.add(buildStep(
                    11,
                    vars("target", target, "left", left, "mid", mid, "right", right, "nums[mid]", nums[mid]),
                    List.of("right"),
                    nums, target, left, mid, right, null,
                    "nums[" + mid + "] (" + nums[mid] + ") > target (" + target + "). Discard right half [" + mid + ".." + oldRight + "] and move right to " + right + ".",
                    "Narrowing Left"
                ));
            }
        }

        steps.add(buildStep(
            14,
            vars("target", target, "left", left, "right", right),
            List.of(),
            nums, target, left, null, right, -1,
            "left (" + left + ") crossed right (" + right + "), so the search window is empty. Target " + target + " is not in the array — return -1.",
            "Not Found"
        ));

        return steps;
    }

    private Step buildStep(int line,
                           Map<String, Object> variables,
                           List<String> changedVars,
                           int[] nums,
                           int target,
                           int left,
                           Integer mid,
                           int right,
                           Integer foundIndex,
                           String narration,
                           String phase) {
        List<Map<String, Object>> cells = new ArrayList<>();
        for (int idx = 0; idx < nums.length; idx++) {
            Map<String, Object> cell = new LinkedHashMap<>();
            cell.put("index", idx);
            cell.put("value", nums[idx]);
            String status;
            if (foundIndex != null && foundIndex == idx) {
                status = "found";
            } else if (idx < left || idx > right) {
                status = "eliminated";
            } else if (mid != null && idx == mid) {
                status = "active";
            } else {
                status = "default";
            }
            cell.put("status", status);
            cells.add(cell);
        }

        Map<String, Object> visual = new LinkedHashMap<>();
        visual.put("type", "binary-search");
        visual.put("target", target);
        visual.put("left", left);
        visual.put("mid", mid);
        visual.put("right", right);
        visual.put("foundIndex", foundIndex);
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
