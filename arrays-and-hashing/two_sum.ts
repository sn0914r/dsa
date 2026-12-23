/**
 * Problem Number: 1
 * Problem: Two Sum
 * Difficulty: Easy
 * Link: https://leetcode.com/problems/two-sum
 * Approach: HashMap - Iterate through nums, calculate the complement for each number, and check if it exists in the HashMap. If it does, return its index along with the current index; otherwise, store the number and its index in the HashMap.
 */

function twoSum(nums: number[], target: number): number[] | void {
  const hashmap: Record<number, number> = {};

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (complement in hashmap) {
      return [i, hashmap[complement]];
    } else {
      hashmap[nums[i]] = i;
    }
  }
}

let nums = [2, 7, 11, 15];
let target = 9;

console.log(twoSum(nums, target));
