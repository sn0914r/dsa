/**
 * Problem Number: 53
 * Problem: Maximum Subarray
 * Difficulty: Medium
 * Link: https://leetcode.com/problems/maximum-subarray
 * Approach: Kadane's Algorithm - Initialize currentSum and maxSum to nums[0]. Iterate through nums from index 1, updating currentSum to the larger of nums[i] (start a new subarray) or currentSum + nums[i] (extend the current subarray). Update maxSum at each step and return it.
 */

function maxSubArray(nums: number[]): number {
  if (nums.length === 0) {
    return 0;
  }

  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

let nums: number[] = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
console.log(maxSubArray(nums));

nums = [-2, -1];
console.log(maxSubArray(nums));

nums = [-1];
console.log(maxSubArray(nums));

export {};
