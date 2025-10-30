function isInteresting(number, awesomePhrases) {
  function isInterestingNumber(n) {
    if (n < 100) return false;
    const s = String(n);
    const len = s.length;

    // 1. In awesomePhrases
    if (awesomePhrases.includes(n)) return true;

    // 2. All same digits
    if (/^(\d)\1+$/.test(s)) return true;

    // 3. Followed by all zeros
    if (/^[1-9]0+$/.test(s)) return true;

    // 4. Palindrome
    if (s === s.split('').reverse().join('')) return true;

    // 5. Sequential increasing: 1234, 7890
    let inc = true;
    for (let i = 0; i < len - 1; i++) {
      const curr = parseInt(s[i]);
      const next = parseInt(s[i + 1]);
      if (next !== (curr + 1) % 10) {
        inc = false;
        break;
      }
    }
    if (inc) return true;

    // 6. Sequential decreasing: 4321, 3210
    let dec = true;
    for (let i = 0; i < len - 1; i++) {
      const curr = parseInt(s[i]);
      const next = parseInt(s[i + 1]);
      if (curr === 1 && next === 0) continue;
      if (curr - next !== 1) {
        dec = false;
        break;
      }
    }
    if (dec) return true;

    return false;
  }

  if (isInterestingNumber(number)) return 2;
  if (isInterestingNumber(number + 1) || isInterestingNumber(number + 2)) return 1;
  return 0;
}

console.log(isInteresting(3, [1337, 256]));     // 0
console.log(isInteresting(11211, []));          // 2 (palindrome)
console.log(isInteresting(11209, []));          // 1 (karena 11211 menarik)
console.log(isInteresting(1337, [1337, 256]));  // 2
console.log(isInteresting(1335, [1337, 256]));  // 1
console.log(isInteresting(100, []));            // 2 (100 = 1 followed by zeros)
console.log(isInteresting(9000, []));           // 2
console.log(isInteresting(7890, []));           // 2 (incrementing with wrap)
console.log(isInteresting(3210, []));           // 2 (decrementing)
console.log(isInteresting(123, []));            // 2 (incrementing)
