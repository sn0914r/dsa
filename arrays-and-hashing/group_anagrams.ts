/**
 * Problem Number: 47
 * Problem: Group Anagram
 * Difficulty: Medium
 * Link: https://leetcode.com/problems/group-anagrams/
 * Approach: Approach: HashMap - Iterate through the strs array and sort each str. Check if the sorted string exists in the HashMap: if it does, push str to its value; otherwise, create a new key with the sorted string and add str to it.
 */

const groupAnagrams = (strs: string[]) => {
  const hashmap: Record<string, string[]> = {};

  for (const str of strs) {
    const strSorted = str.split("").sort().join("");

    if (strSorted in hashmap) {
      hashmap[strSorted].push(str);
    } else {
      hashmap[strSorted] = [str];
    }
  }

  return Array.from(Object.values(hashmap));
};

const tc = ["eat", "tea", "tan", "ate", "nat", "bat"];
// Output: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]];
console.log(groupAnagrams(tc));
