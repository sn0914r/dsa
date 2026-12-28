/**
 * Problem Number: 167
 * Problem: Two Sum II - Input Array Is Sorted
 * Difficulty: Medium
 * Link: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted
 * Approach: Two Pointers - Set up left and right pointers at both ends and calculate the sum of the elements at those positions. If the sum is greater than target, move right--; if it is less than target, move left++; if it equals target, return [left + 1, right + 1].
 */

function twoSum(nums: number[], target: number) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    if (nums[left] + nums[right] > target) {
      right--;
    } else if (nums[left] + nums[right] < target) {
      left++;
    } else {
      return [++left, ++right];
    }
  }
}

console.log(twoSum([0, 0, 3, 4], 0));
console.log(twoSum([-1, 0], -1));
