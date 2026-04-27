// first example
// const text = "I love dogs!"
// const pattern = /cats/;
// console.log(pattern.test(text))


//second example
const text2 = 'My phone number is 12345 and 678!';
const num_pattern = /\d+/g;
console.log(text2.match(num_pattern))

console.log(/\w/.test("abc123"))

// Firstname Lastname
const sentence = "My name is John Doe and my friend is Ben Taylor!"
const name_pattern = /[A-Z][a-z]+\s[A-Z][a-z]+/g;
  console.log(sentence.match(name_pattern));

const text3 = "My phone number is 1234567"
const pattern3 = /\d+/
console.log(text3.replace(pattern3,"555555"))