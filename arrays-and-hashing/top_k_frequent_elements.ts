/**
 * Problem Number: 347
 * Problem: Top K Frequent Elements
 * Difficulty: Medium
 * Link: https://leetcode.com/problems/top-k-frequent-elements
 * Approach: HashMap - Iterate through the nums array and store each element's frequency in a HashMap. Sort the entries by their values in descending order and return the first k keys.
 */

function topKFrequentElements(nums: number[], k: number): number[] {
  const hashmap: Record<string, number> = {};

  for (const n of nums) {
    if (n in hashmap) {
      hashmap[n] += 1;
    } else {
      hashmap[n] = 1;
    }
  }

  const result = Object.entries(hashmap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map((e) => Number(e[0]));

  return result;
}

const nums = [1, 2, 1, 2, 1, 2, 3, 1, 3, 2];
const k = 2;
console.log(topKFrequentElements(nums, k));

export {};
