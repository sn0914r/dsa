/**
 * Problem Number: 125
 * Problem: Valid Palindrome
 * Difficulty: Easy
 * Link: https://leetcode.com/problems/valid-palindrome/
 * Approach: Two Pointers - First, clean the string by keeping only lowercase alphanumeric characters. Set up left and right pointers on the new string and compare the characters at both positions. If they match, move left++ and right--; otherwise, return false. Return true if the loop finishes.
 */

function isPalindrome(s: string): boolean {
  let ns = "";

  for (const ch of s) {
    if (/^[a-zA-Z0-9]$/.test(ch)) {
      ns += ch.toLocaleLowerCase();
    }
  }

  console.log(ns);

  let left = 0;
  let right = ns.length - 1;

  while (left < right) {
    if (ns[left] === ns[right]) {
      left++;
      right--;
    } else {
      return false;
    }
  }

  return true;
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));
