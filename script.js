//1.------------------------Part 1 Thinking Functionally---------------------------
//1.Take an array of numbers and return the sum.
let sum = 0;
const array = [1, 2, 3, 4, 5];
function arraySum(arr) {
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log(`Array sum is: ${arraySum(array)}`);

//2.Take an arrau of numbers and return the average.
let avg = 0;
function arrayAvg(arr) {
  avg = sum / arr.length;
  return avg;
}
console.log(`Array average is: ${arrayAvg(array)}`);

//3.Take an array of strings and return the longest string.
const stringArr = ["apple", "banana", "fish", "dog"];

function longestStr(arr) {
  if (arr.length === 0) {
    console.log("array is empty");
  }
  let longest = stringArr[0];
  for (let i = 0; i < stringArr.length; i++) {
    if (longest.length < stringArr[i].length) {
      longest = stringArr[i];
    }
  }
  return longest;
}
console.log(`the longest string from the array is: ${longestStr(stringArr)}`);

//4. Take an array of strings, and a number and return an array of the strings that are longer than the given number.
let greetings = ["say", "hello", "in", "the", "morning"];
function stringsLongerThan(arr, num) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].length > num) {
      result.push(arr[i]);
    }
  }
  return result;
}
let num = 3;

console.log(
  `the string longer than ${num} is: ${JSON.stringify(
    stringsLongerThan(greetings, 3)
  )}`
);

//5. Take a number, n, and print every number between 1 and n without using loops. Use recursion;
let n = 10;
function print(n) {
  if (n == 0) {
    return;
  } else {
    console.log(`num: ${n}`);
    print(n - 1);
  }
}
print(n);

//2.------------------------Part 2 Thinking Methodically-------------------------------------------------
let data = [
  { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
  { id: "48", name: "Barry", occupation: "Runner", age: "25" },
  { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
  { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
  { id: "7", name: "Bilbo", occupation: "None", age: "111" },
];

//1.Sort the array by age
function compareAge(first, second) {
  return Number(first.age) - Number(second.age);
}

const sortedArr = [...data].sort(compareAge);
console.log(sortedArr);

//2.Filter out age greater than 50
function lessThan50(person) {
  return Number(person.age) <= 50;
}

const filteredData = data.filter(lessThan50);
console.log(filteredData);

//3. Map to change the key from "occupation" to "job" and increment age by 1
const mappedData = data.map(({ occupation, age, ...rest }) => ({
  ...rest,
  job: occupation,
  age: Number(age) + 1,
}));

console.log(mappedData);

//4. Use reduce method to calculate the sum of the ages then use
//result to calculate the average age.

function ageSum(sum, person) {
  return sum + Number(person.age);
}

const totalAge = data.reduce(ageSum, 0);
const avgAge = totalAge / data.length;

console.log(`Total age is: ${totalAge} and average age is: ${avgAge}.`);

//3. ---------------------------------Part 3 Thinking Critically---------------------------------------------------
//1.Take an object and increment its age field
function originalAge(person) {
  if (person.age === undefined) {
    person.age = 0;
  }
  person.age += 1;
  person.updated_at = new Date();
  return person;
}

//2. Take an object, make a copy, and increment the age field of the copy. Return the copy.
function copyOfAge(person) {
  const copy = { ...person };
  if (copy.age === undefined) {
    copy.age = 0;
  }
  copy.age += 1;
  copy.updated_at = new Date();
  return copy;
}
