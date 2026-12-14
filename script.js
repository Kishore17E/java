// 1. Find the sum of array elements
function arraySum(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
  }
  return sum;
}

function showArraySum() {
  document.getElementById("out1").textContent = arraySum([10, 20, 30, 40]);
}

// 2. Find the largest number in an array
function largestNumber(numbers) {
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }
  return largest;
}

function showLargest() {
  document.getElementById("out2").textContent = largestNumber([12, 45, 7, 89, 23]);
}

// 3. Filter even numbers from an array
function evenNumbers(numbers) {
  let even = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      even.push(numbers[i]);
    }
  }
  return even;
}

function showEvens() {
  document.getElementById("out3").textContent = evenNumbers([1, 2, 3, 4, 5, 6, 7, 8]).join(", ");
}

// 4. Reverse an array
function reverseArray(numbers) {
  let reversed = [];
  for (let i = numbers.length - 1; i >= 0; i--) {
    reversed.push(numbers[i]);
  }
  return reversed;
}

function showReverse() {
  document.getElementById("out4").textContent = reverseArray([1, 2, 3, 4, 5]).join(", ");
}

// 5. Create and display a student object
let student = {
  name: "Kishore",
  department: "CSE",
  year: 2
};

function showStudent() {
  document.getElementById("out5").textContent =
    student.name + " - " + student.department + " - Year " + student.year;
}

// 6. Update an object property
function updateStudent() {
  student.marks = 90;
  document.getElementById("out6").textContent =
    student.name + "'s marks: " + student.marks;
}

// 7. Calculate factorial using a function
function factorial(number) {
  if (number < 0) {
    return "Enter a non-negative number";
  }

  let result = 1;
  for (let i = 1; i <= number; i++) {
    result = result * i;
  }
  return result;
}

function showFactorial() {
  let number = Number(document.getElementById("factorialNumber").value);
  document.getElementById("out7").textContent = factorial(number);
}

// 8. Check whether a number is prime
function isPrime(number) {
  if (number <= 1) {
    return false;
  }

  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      return false;
    }
  }
  return true;
}

function showPrime() {
  let number = Number(document.getElementById("primeNumber").value);
  document.getElementById("out8").textContent =
    isPrime(number) ? "Prime number" : "Not a prime number";
}

// 9. Change webpage text using the DOM
function changeText() {
  document.getElementById("changeText").textContent = "The text has been changed using JavaScript!";
}

// 10. Add a new item to a list using the DOM
function addItem() {
  let input = document.getElementById("itemInput");
  let itemName = input.value.trim();

  if (itemName === "") {
    alert("Please enter an item.");
    return;
  }

  let listItem = document.createElement("li");
  listItem.textContent = itemName;
  document.getElementById("itemList").appendChild(listItem);
  input.value = "";
}
