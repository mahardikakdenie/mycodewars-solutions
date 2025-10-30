/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function(s) {
    if (s.length <= 1) return s;

    let start = 0;
    let maxLength = 1;

    // Helper function to expand around center
    function expandAroundCenter(left, right) {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            const currentLength = right - left + 1;
            if (currentLength > maxLength) {
                maxLength = currentLength;
                start = left;
            }
            left--;
            right++;
        }
    }

    for (let i = 0; i < s.length; i++) {
        // Odd-length palindromes (center at i)
        expandAroundCenter(i, i);
        // Even-length palindromes (center between i and i+1)
        expandAroundCenter(i, i + 1);
    }

    return s.substring(start, start + maxLength);
};

// Test
console.log("long : ", longestPalindrome('cbbd')); // → "bb"
console.log("long : ", longestPalindrome('babad')); // → "bab" or "aba"
console.log("long : ", longestPalindrome('c')); // → "c"
console.log("long : ", longestPalindrome('ac')); // → "a" or "c"
