// 1. Reverse a String
// Task: Write a function that takes a string and returns it reversed.

function reverseStringLoop(s) {
  let result = "";
  for (let i = s.length - 1; i >= 0; i--) {
    result += s[i];
  }
  return result;
}



function fizzBuzz(n) {
  const result = [];

  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i.toString());
  }

  return result;
}


function findMax(nums) {
  let max = nums[0];
  for (let num of nums) {
    if (num > max) max = num;
  }
  return max;
}

function isPalindrome(s) {
    // lowercase manually, keep only a-z 0-9
    let cleaned = "";
    for (let i = 0; i < s.length; i++) {
        let c = s[i];
        if (c >= "A" && c <= "Z") c = s[i].toLowerCase();
        if ((c >= "a" && c <= "z") || (c >= "0" && c <= "9")) {
            cleaned += c;
        }
    }
    // compare forward and backward
    let left = 0, right = cleaned.length - 1;
    while (left < right) {
        if (cleaned[left] !== cleaned[right]) return false;
        left++;
        right--;
    }
    return true;
}

function arraySum(nums) {
    let total = 0;
    for (let i = 0; i < nums.length; i++) {
        total += nums[i];
    }
    return total;
}

function countVowels(s) {
    let count = 0;
    for (let i = 0; i < s.length; i++) {
        let c = s[i];
        if (c >= "A" && c <= "Z") c = s[i].toLowerCase();
        if (c === "a" || c === "e" || c === "i" ||
            c === "o" || c === "u") {
            count++;
        }
    }
    return count;
}function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function evenNumbers(nums) {
    let result = [];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] % 2 === 0) {
            result[result.length] = nums[i];
        }
    }
    return result;
}

function fibonacci(n) {
    let seq = [];
    seq[0] = 0;
    if (n === 1) return seq;
    seq[1] = 1;
    for (let i = 2; i < n; i++) {
        seq[i] = seq[i - 1] + seq[i - 2];
    }
    return seq;
}

function findMinimum(nums) {
    let minimum = nums[0];
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] < minimum) minimum = nums[i];
    }
    return minimum;
}



console.log("1:", reverseStringLoop("hello"));
console.log("2:", fizzBuzz(15));
console.log("3:", findMax([3, 7, 2, 9, -1]));
console.log("4:", isPalindrome("racecar"));
console.log("5:", arraySum([1, 2, 3, 4, 5]));
console.log("6:", countVowels("hello world"));
console.log("7:", factorial(5));
console.log("8:", evenNumbers([1, 2, 3, 4, 5, 6]));
console.log("9:", fibonacci(8));
console.log("10:", findMinimum([3, 1, 7, 2]));

