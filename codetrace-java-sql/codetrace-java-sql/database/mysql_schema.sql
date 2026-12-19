-- ==============================================================================
-- Standalone MySQL 8+ Setup Script for CodeTrace
-- Run this in MySQL Workbench or MySQL CLI if you choose MySQL over H2.
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS codetrace_db;
USE codetrace_db;

CREATE TABLE IF NOT EXISTS problems (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    category VARCHAR(60) NOT NULL,
    difficulty VARCHAR(30) NOT NULL,
    time_complexity VARCHAR(60) NOT NULL,
    space_complexity VARCHAR(60) NOT NULL,
    analogy_title VARCHAR(120) NOT NULL,
    analogy_text TEXT NOT NULL,
    real_world_steps TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS execution_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    problem_id VARCHAR(50) NOT NULL,
    problem_title VARCHAR(100) NOT NULL,
    mode VARCHAR(40) NOT NULL,
    input_json TEXT NOT NULL,
    input_summary VARCHAR(200) NOT NULL,
    result_summary VARCHAR(200) NOT NULL,
    total_steps INT NOT NULL,
    executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_history_problem FOREIGN KEY (problem_id) REFERENCES problems(id)
);

INSERT IGNORE INTO problems (id, title, category, difficulty, time_complexity, space_complexity, analogy_title, analogy_text, real_world_steps) VALUES
('count-primes', 'Count Primes (Sieve of Eratosthenes)', 'Math & Arrays', 'Beginner', 'O(n log log n)', 'O(n)', 'The Locker Crossing-Out Game',
 'Imagine lockers numbered 0 to n, all initially marked open (true). Lockers 0 and 1 are never prime, so we close them first. Next, we walk down the hallway: whenever we see an open locker i, it must be prime! Then we jog ahead and slam shut every multiple of i (2i, 3i, 4i...) because they can be divided by i. Whatever stays open at the end is a prime number.',
 '1. Mark all numbers 2..n-1 as potentially prime (true).|2. Start at i = 2. If primes[i] is true, it is a confirmed prime.|3. Cross out all multiples j = 2*i, 3*i, ... as false.|4. Count all boxes still marked true.'),
('reverse-integer', 'Reverse Integer', 'Math & Digits', 'Beginner', 'O(log10 n)', 'O(1)', 'Unstacking & Restacking Numbered Plates',
 'Think of a number like 1234 as a stack of digit plates. Using x % 10 peels the rightmost digit (4) off the original number. Multiplying result by 10 shifts existing digits left to make room, then adding lastDigit snaps the peeled digit onto the end. Finally, x / 10 chops off the last digit from x until nothing is left.',
 '1. Extract the last digit using x % 10.|2. Check for 32-bit integer overflow before pushing.|3. Shift result left and append: result = result * 10 + lastDigit.|4. Shrink x using integer division: x = x / 10.'),
('binary-search', 'Binary Search', 'Searching & Two Pointers', 'Beginner', 'O(log n)', 'O(1)', 'Finding a Word in a Physical Dictionary',
 'You never look up "Mango" by reading page 1, page 2, page 3... You open the dictionary straight to the middle! If the middle page starts with "P", you immediately ignore the entire right half and focus only on the left half. Cutting the search space in half every step lets you find 1 item among 1,000,000 in at most 20 steps.',
 '1. Set left = 0 and right = array length - 1.|2. Check the middle index: mid = left + (right - left) / 2.|3. If nums[mid] == target, you found it!|4. If nums[mid] < target, discard left half; else discard right half.'),
('two-sum', 'Two Sum', 'Arrays & HashMap', 'Beginner', 'O(n) HashMap / O(n^2) Brute Force', 'O(n) HashMap / O(1) Brute Force', 'The Coat-Check Partner Match',
 'Suppose you need two bills that add up to 9. In Brute Force, you pick one bill and compare it against every remaining bill. With a HashMap (a smart notebook), when you see 2 you calculate your needed partner (9 - 2 = 7). You ask your notebook: "Have I seen 7?" If not, write down (2 -> index 0) and move on. When you reach 7, you ask for 2 — instant match!',
 '1. Walk through each element nums[i].|2. Compute needed complement = target - nums[i].|3. Check if complement is already stored in the HashMap.|4. If yes, return both indices; otherwise store (nums[i] -> i).');
