function count(string) {
  const strings = string.split("");
  const counts = {};
  strings.forEach((char) => {
    if (counts[char]) {
      counts[char] += 1;
    } else {
      counts[char] = 1;
    }
  });
  return counts;
}

// Generates a "wave" of strings by capitalizing one character at a time
function wave(str) {
  const result = [];
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== ' ') {
      const waveStr = str.slice(0, i) + str[i].toUpperCase() + str.slice(i + 1);
      result.push(waveStr);
    }
  }
  return result;
}

// Returns array a with all values from array b removed
function arrayDiff(a, b) {
  return a.filter(x => !b.includes(x));
}

// Checks if a number is prime
function isPrime(num) {
  if (num <= 1) {
    return false;
  }
  if (num === 2) {
    return true;
  }
  if (num % 2 === 0) {
    return false;
  }
  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

// Returns like message based on names provided
function likes(names) {
  const count = names.length;
  if (count === 0) {
    return "no one likes this";
  } else if (count === 1) {
    return `${names[0]} likes this`;
  } else if (count === 2) {
    return `${names[0]} and ${names[1]} like this`;
  } else if (count === 3) {
    return `${names[0]}, ${names[1]} and ${names[2]} like this`;
  } else {
    return `${names[0]}, ${names[1]} and ${count - 2} others like this`;
  }
}

// Returns the top 3 most frequent words in a text
function topThreeWords(text) {
  text = text.toLowerCase();
  const words = [];
  let currentWord = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if ((char >= 'a' && char <= 'z') || char === "'") {
      currentWord += char;
    } else {
      if (currentWord) {
        if (/[a-z]/.test(currentWord)) {
          words.push(currentWord);
        }
        currentWord = '';
      }
    }
  }
  if (currentWord && /[a-z]/.test(currentWord)) {
    words.push(currentWord);
  }
  const wordCount = new Map();
  for (const word of words) {
    wordCount.set(word, (wordCount.get(word) || 0) + 1);
  }
  let top1 = null, top2 = null, top3 = null;
  for (const [word, count] of wordCount) {
    if (top1 === null || count > wordCount.get(top1)) {
      top3 = top2;
      top2 = top1;
      top1 = word;
    } else if (top2 === null || count > wordCount.get(top2)) {
      top3 = top2;
      top2 = word;
    } else if (top3 === null || count > wordCount.get(top3)) {
      top3 = word;
    }
  }
  return [top1, top2, top3].filter(word => word !== null);
}

// Generates all unique permutations of a string
function permutations(string) {
  const result = new Set();
  if (string.length <= 1) {
    return [string];
  }
  function permute(arr, current = '') {
    if (arr.length === 0) {
      result.add(current);
      return;
    }
    for (let i = 0; i < arr.length; i++) {
      const char = arr[i];
      const remaining = arr.slice(0, i).concat(arr.slice(i + 1));
      permute(remaining, current + char);
    }
  }
  permute(string.split(''));
  return Array.from(result);
}

function lastDigit(a, b) {
  if (b === 0n) return 1n;

  const baseLast = Number(a % 10n);

  if (baseLast === 0) return 0n;

  const cycles = {
    1: [1],
    2: [2, 4, 8, 6],
    3: [3, 9, 7, 1],
    4: [4, 6],
    5: [5],
    6: [6],
    7: [7, 9, 3, 1],
    8: [8, 4, 2, 6],
    9: [9, 1]
  };

  const cycle = cycles[baseLast];
  const len = cycle.length;

  // Hitung b mod panjang siklus
  const mod = Number(b % BigInt(len));
  const index = mod === 0 ? len - 1 : mod - 1;

  return BigInt(cycle[index]);
}

function nextBigger(n) {
  const digits = n.toString().split('').map(Number);

  let i = digits.length - 2;
  while (i >= 0 && digits[i] >= digits[i + 1]) i--;

  if (i === -1) return -1;

  let j = digits.length - 1;
  while (digits[j] <= digits[i]) j--;

  [digits[i], digits[j]] = [digits[j], digits[i]];

  const result = parseInt(
    digits.slice(0, i + 1).concat(digits.slice(i + 1).reverse()).join('')
  );

  return result > n ? result : -1;
}
// console.log("next : ",  nextBigger(2391));

// console.log(nextBigger(12) == 21)
// console.log(nextBigger(513) == 531)
// console.log(nextBigger(2017) === 2071)
// console.log(nextBigger(414) === 441)
// console.log(nextBigger(144) == 414)

// console.log(nextBigger(555183127804));
// console.log(nextBigger(880952897));

function solution(input, markers) {
  // Pisahkan input menjadi baris-baris
  return input.split('\n')
    .map(line => {
      // Cari posisi pertama dari salah satu marker
      let end = line.length;
      for (let marker of markers) {
        const index = line.indexOf(marker);
        if (index !== -1 && index < end) {
          end = index; // ambil posisi marker paling awal
        }
      }
      // Ambil bagian sebelum marker, lalu trim whitespace di akhir
      return line.slice(0, end).trimEnd();
    })
    .join('\n'); // Gabungkan kembali menjadi string
}

// console.log(solution(/));
