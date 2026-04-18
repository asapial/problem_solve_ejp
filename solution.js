function reverseStringLoop(s) {
  let result = "";
  for (let i = s.length - 1; i >= 0; i--) {
    result += s[i];
  }
  return result;
}


const reveseString=reverseStringLoop('pial');
console.log(reveseString)