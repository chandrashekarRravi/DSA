var isAnagram = function (s, t) {
  if (s.length !== t.length) return false;
  let count = new Array(26).fill(0);

  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - "a".charCodeAt(0)]++;
  }
  for (let i = 0; i < t.length; i++) {
    count[t.charCodeAt(i) - "a".charCodeAt(0)]--;
  }
  for (let i = 0; i < 26; i++) {
    if (count[i] !== 0) return false;
  }
  return true;
};
console.log(isAnagram("anagram", "nagaram")); // true
console.log(isAnagram("rat", "car")); // false
// Time Complexity: O(n)
// Space Complexity: O(1)
// where n is the length of the strings
// where s and t are the strings
// where count is the frequency array
// where i is the index of the frequency array
// where s.charCodeAt(i) - 'a'.charCodeAt(0) is the index of the frequency array
// where t.charCodeAt(i) - 'a'.charCodeAt(0) is the index of the frequency array
// where 26 is the number of lowercase English letters
// where 'a' is the first lowercase English letter
// where 'z' is the last lowercase English letter
// where true is the return value if s and t are anagrams
// where false is the return value if s and t are not anagrams
