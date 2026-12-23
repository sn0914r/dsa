/**
 * Problem Number: 242
 * Problem: Valid Anagram
 * Difficulty: Easy
 * Link: https://leetcode.com/problems/valid-anagram
 * Approach: HashMap - First, check if both strings have the same length; if not, return false. Store the frequency of each character from the first string in a HashMap. Then iterate through the second string: if a character is missing from the HashMap, return false; otherwise, decrease its count and delete the key when it reaches 0. Finally, return true if no keys remain, otherwise false.
 */

function isAnagram(s1: string, s2: string): boolean {
  if (s1.length !== s2.length) return false;

  const freq_map: Record<string, number> = {};

  for (const s of s1) {
    if (s in freq_map) {
      freq_map[s] += 1;
    } else {
      freq_map[s] = 1;
    }
  }

  for (const s of s2) {
    if (s in freq_map) {
      freq_map[s] -= 1;

      if (freq_map[s] === 0) {
        delete freq_map[s];
      }
    } else {
      return false;
    }
  }

  return Object.keys(freq_map).length === 0;
}

const i1 = isAnagram("anagram", "nagaram");
console.log(i1);
const i2 = isAnagram("rat", "cat");
console.log(i2);
