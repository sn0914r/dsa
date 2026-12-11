/**
 * Problem Number: 128
 * Problem: Longest Consecutive Sequence
 * Difficulty: Medium
 * Link: https://leetcode.com/problems/longest-consecutive-sequence
 * Approach: HashSet - Store all nums in a HashSet for fast lookups and to avoid duplicates. For each num, check if num + 1 exists; if it does, skip the iteration. Otherwise, count downward by subtracting 1 until the sequence breaks while tracking the size, then return the maximum size.
 */

const longestConsecutiveSequence = (nums: number[]) => {
  const numsSet = new Set<number>();
  let maxSize = 0;

  for (const num of nums) {
    numsSet.add(num);
  }

  for (const num of numsSet) {
    if (!numsSet.has(num + 1)) {
      let currentSize = 1;
      let currentNum = num;

      while (numsSet.has(currentNum - 1)) {
        currentSize += 1;
        currentNum -= 1;
      }

      maxSize = maxSize > currentSize ? maxSize : currentSize;
    }
  }

  return maxSize;
};

const tc1 = [100, 4, 200, 1, 3, 2];
console.log(longestConsecutiveSequence(tc1));
