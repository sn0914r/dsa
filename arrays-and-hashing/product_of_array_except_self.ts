/**
 * Problem Number: 238
 * Problem: Product of Array Except Self
 * Difficulty: Medium
 * Link: https://leetcode.com/problems/product-of-array-except-self
 * Approach: Prefix & Suffix Products - Build a prefixProduct array where each index stores the product of all elements before it, and a suffixProduct array where each index stores the product of all elements after it. Multiply prefixProduct[i] and suffixProduct[i] for each index into finalProducts, then return it.
 */

function productExceptSelf(nums: number[]): number[] | void {
  const n = nums.length;
  const prefixProduct = Array(n).fill(1);
  const suffixProduct = Array(n).fill(1);
  const finalProducts = Array(n).fill(1);

  for (let i = 1; i < n; i++) {
    prefixProduct[i] = prefixProduct[i - 1] * nums[i - 1];
  }

  for (let i = n - 2; i >= 0; i--) {
    suffixProduct[i] = suffixProduct[i + 1] * nums[i + 1];
  }

  for (let i = 0; i < n; i++) {
    finalProducts[i] = prefixProduct[i] * suffixProduct[i];
  }

  return finalProducts;
}

const nums = [1, 2, 3, 4];
console.log(productExceptSelf(nums));

export {};
