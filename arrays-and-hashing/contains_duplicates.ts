/**
 * Problem Number: 217
 * Problem: Contains Duplicates 1
 * Difficulty: Easy
 * Link: https://leetcode.com/problems/contains-duplicate
 * Approach: HashSet - Iterate through each number and track it in a HashSet. If a number already exists in the HashSet, return true; otherwise, return false after the loop.
 */

const containsDuplicates = (nums: number[]) => {
  const seen = new Set<number>();

  for (let num of nums) {
    if (seen.has(num)) {
      return true;
    }

    seen.add(num);
  }

  return false;
};

let testCase1 = [1, 2, 3, 1];
console.log(containsDuplicates(testCase1));

let testCase2 = [1, 2, 3, 4];
console.log(containsDuplicates(testCase2));

let testCase3 = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2];
console.log(containsDuplicates(testCase3));
