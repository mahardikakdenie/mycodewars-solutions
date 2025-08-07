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

function wave(str){
    // expected output: "Hello world", "hEllo world", "heLlo world", etc.
    const result = [];
    for (let i = 0; i < str.length; i++ ){
        if (str[i] !== ' ') {
            
            const waveStr = str.slice(0, i) + str[i].toUpperCase() + str.slice(i + 1);
            result.push(waveStr);
        }
    }
    return result;
}
wave("hello world");

function arrayDiff(a, b) {
  return a.filter(x => !b.includes(x));
}

arrayDiff([1,2,2,2,3], [2]); // [1,3]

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

isPrime(11); // false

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

console.log(likes(["Alex", "Jacob", "Mark", "Max"])); // "Alex, Jacob and 2 others like this"
