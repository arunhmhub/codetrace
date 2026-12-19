package com.codetrace.engine;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Holds the exact Java source lines and beginner-friendly tooltips
 * for all 4 DSA visualizers so backend line numbers always match the code viewer.
 */
public class JavaCodeCatalog {

    public static Map<String, List<String>> getCodeVariants(String problemId) {
        Map<String, List<String>> variants = new LinkedHashMap<>();
        switch (problemId) {
            case "count-primes":
                variants.put("default", List.of(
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
                ));
                break;

            case "reverse-integer":
                variants.put("default", List.of(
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
                ));
                break;

            case "binary-search":
                variants.put("default", List.of(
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
                ));
                break;

            case "two-sum":
                variants.put("hashmap", List.of(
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
                ));
                variants.put("bruteforce", List.of(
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
                ));
                break;
            default:
                break;
        }
        return variants;
    }

    public static Map<String, Map<Integer, String>> getTooltips(String problemId) {
        Map<String, Map<Integer, String>> result = new LinkedHashMap<>();
        switch (problemId) {
            case "count-primes": {
                Map<Integer, String> tips = new LinkedHashMap<>();
                tips.put(1, "Method receives n and counts all prime numbers strictly less than n.");
                tips.put(2, "Creates a boolean array with indices 0 through n.");
                tips.put(3, "Assumes every number is prime initially by filling the array with true.");
                tips.put(4, "0 and 1 are mathematically not prime, so we mark both false.");
                tips.put(5, "Tracks how many confirmed prime numbers we have discovered.");
                tips.put(6, "Outer loop checks each candidate number i from 2 up to n - 1.");
                tips.put(7, "If primes[i] is still true, no smaller number divided it — so i is prime!");
                tips.put(8, "Increment our confirmed prime counter.");
                tips.put(9, "Inner loop jumps through multiples of i: 2*i, 3*i, 4*i... strictly below n.");
                tips.put(10, "Cross out multiple j as false since it is divisible by i.");
                tips.put(14, "Return the total number of primes strictly less than n.");
                result.put("default", tips);
                break;
            }
            case "reverse-integer": {
                Map<Integer, String> tips = new LinkedHashMap<>();
                tips.put(1, "Method takes a 32-bit signed integer x to reverse its digits.");
                tips.put(2, "Accumulator variable that builds the reversed number digit by digit.");
                tips.put(3, "Keep looping as long as x still has digits remaining (works for negative numbers too).");
                tips.put(4, "Modulo 10 extracts the rightmost digit of x (preserves sign in Java).");
                tips.put(5, "Guard check ensures multiplying result by 10 will not overflow 32-bit int limits.");
                tips.put(6, "Returns 0 if reversing would overflow Integer.MAX_VALUE or Integer.MIN_VALUE.");
                tips.put(8, "Shifts current result one decimal place left and appends lastDigit.");
                tips.put(9, "Integer division by 10 drops the rightmost digit from x.");
                tips.put(11, "Returns the completed reversed integer.");
                result.put("default", tips);
                break;
            }
            case "binary-search": {
                Map<Integer, String> tips = new LinkedHashMap<>();
                tips.put(1, "Searches a sorted array nums for target and returns its index.");
                tips.put(2, "Left boundary starts at index 0.");
                tips.put(3, "Right boundary starts at the last valid index of the array.");
                tips.put(4, "Continue searching while the active window [left..right] is non-empty.");
                tips.put(5, "Calculates middle index safely without risking (left + right) integer overflow.");
                tips.put(6, "Checks if the middle element equals our target value.");
                tips.put(7, "Exact match found! Immediately return index mid.");
                tips.put(8, "If middle value is smaller than target, target must be in the right half.");
                tips.put(9, "Discard mid and everything to its left by moving left to mid + 1.");
                tips.put(10, "Otherwise middle value is larger than target, so target must be in the left half.");
                tips.put(11, "Discard mid and everything to its right by moving right to mid - 1.");
                tips.put(14, "Search window became empty — target does not exist in the array.");
                result.put("default", tips);
                break;
            }
            case "two-sum": {
                Map<Integer, String> hm = new LinkedHashMap<>();
                hm.put(1, "Finds two indices whose values sum to target in O(n) time.");
                hm.put(2, "HashMap remembers previously seen numbers: key = value, value = its index.");
                hm.put(3, "Walk through the array once with index i.");
                hm.put(4, "Compute the exact partner number needed so nums[i] + complement == target.");
                hm.put(5, "O(1) instant lookup: did we already see complement earlier?");
                hm.put(6, "Match found! Return the saved index of complement and current index i.");
                hm.put(8, "Store current number and its index in the HashMap for future elements.");
                hm.put(10, "Return empty array if no two numbers add up to target.");
                result.put("hashmap", hm);

                Map<Integer, String> bf = new LinkedHashMap<>();
                bf.put(1, "Brute Force approach checks every possible pair (i, j) in O(n^2) time.");
                bf.put(2, "Outer pointer i selects the first element of the pair.");
                bf.put(3, "Inner pointer j starts at i + 1 so we never reuse the same index.");
                bf.put(4, "Add the two candidate numbers together.");
                bf.put(5, "Check if this pair matches the target sum.");
                bf.put(6, "Found the matching pair! Return indices i and j.");
                bf.put(10, "All pairs checked with no match; return empty array.");
                result.put("bruteforce", bf);
                break;
            }
            default:
                break;
        }
        return result;
    }
}
