// ==================== Q1: Personalized Greeting ====================
const userName = prompt("Enter your name:");
const userAge = Number(prompt("Enter your age:"));
const birthYear = 2026 - userAge;
console.log(`Hello ${userName}! You are ${userAge} years old and you were born around ${birthYear}`);

// ==================== Q2: Currency Converter ====================
const egp = Number(prompt("Enter amount in EGP:"));
const usd = (egp / 47.22).toFixed(2);
const eur = (egp / 54.35).toFixed(2);
const gbp = (egp / 61.95).toFixed(2);
console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP`);

// ==================== Q3: Even or Odd Checker ====================
const num = Number(prompt("Enter a number:"));
if (num % 2 === 0) {
  console.log(`${num} is an even number`);
} else {
  console.log(`${num} is an odd number`);
}

// ==================== Q4: Time of Day Greeting ====================
const hour = Number(prompt("Enter hour (0-23):"));
if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
  console.log("Good evening!");
} else {
  console.log("Invalid hour");
}

// ==================== Q5: Average Score Calculator ====================
const s1 = Number(prompt("Enter score 1:"));
const s2 = Number(prompt("Enter score 2:"));
const s3 = Number(prompt("Enter score 3:"));
const avg = (s1 + s2 + s3) / 3;
const status = avg >= 50 ? "Pass" : "Fail";
console.log(`Average: ${avg.toFixed(2)}, Status: ${status}`);

// ==================== Q6: Simple Calculator ====================
const n1 = Number(prompt("Enter first number:"));
const n2 = Number(prompt("Enter second number:"));
const op = prompt("Enter operator (+, -, *, /):");

switch (op) {
  case "+":
    console.log(`${n1} + ${n2} = ${n1 + n2}`);
    break;
  case "-":
    console.log(`${n1} - ${n2} = ${n1 - n2}`);
    break;
  case "*":
    console.log(`${n1} * ${n2} = ${n1 * n2}`);
    break;
  case "/":
    console.log(n2 !== 0 ? `${n1} / ${n2} = ${n1 / n2}` : "Cannot divide by zero");
    break;
  default:
    console.log("Invalid operator");
}

// ==================== Q7: Multiplication Table ====================
const tableNum = Number(prompt("Enter a number:"));
for (let i = 1; i <= 10; i++) {
  console.log(`${tableNum} x ${i} = ${tableNum * i}`);
}

// ==================== Q8: Even Numbers Printer ====================
let evens = "";
for (let i = 2; i <= 10; i += 2) {
  evens += i + " ";
}
console.log(evens.trim());

// ==================== Q9: Factorial Calculator ====================
let factorial = 1;
for (let i = 1; i <= 5; i++) {
  factorial *= i;
}
console.log(factorial);

// ==================== Q10: Smallest Integer Finder ====================
let n = 1;
while (n * n <= 50) {
  n++;
}
console.log(n);

// ==================== Q11: Value Swapper ====================
let a = Number(prompt("Enter num1:"));
let b = Number(prompt("Enter num2:"));
a = a + b;
b = a - b;
a = a - b;
console.log(`After Swapping: num1=${a}, num2=${b}`);

// ==================== Q12: Movie Access Checker ====================
const age = Number(prompt("Enter age:"));
const ticketAnswer = prompt("Has ticket? (yes/no)").toLowerCase();
const hasTicket = ticketAnswer === "yes";
const canEnter = age >= 18 || hasTicket;
console.log(`Access granted: ${canEnter}`);

// ==================== Q13: Largest Number Finder ====================
const x = Number(prompt("Enter first number:"));
const y = Number(prompt("Enter second number:"));
const z = Number(prompt("Enter third number:"));
let largest;

if (x >= y) {
  if (x >= z) {
    largest = x;
  } else {
    largest = z;
  }
} else {
  if (y >= z) {
    largest = y;
  } else {
    largest = z;
  }
}
console.log(`Largest number is: ${largest}`);

// ==================== Q14: Salary Calculator ====================
const hours = Number(prompt("Enter hours worked:"));
const rate = Number(prompt("Enter hourly rate:"));
let regular = 0;
let overtime = 0;

if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * (rate * 1.5);
} else {
  regular = hours * rate;
}
const total = regular + overtime;
console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);

// ==================== Q15: BMI Calculator ====================
const weight = Number(prompt("Enter weight (kg):"));
const height = Number(prompt("Enter height (m):"));
const bmi = weight / (height * height);
let category = "";

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}
console.log(`BMI: ${bmi.toFixed(2)}\n${category}`);

// ==================== Q16: Shopping Cart Total ====================
const subtotal = Number(prompt("Enter purchase amount:"));
const tax = subtotal * 0.1;
let discount = 0;

if (subtotal > 100) {
  discount = subtotal * 0.05;
}
const finalPrice = subtotal + tax - discount;
console.log(`Subtotal: $${subtotal}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`);

// ==================== Q17: ATM Simulator ====================
let balance = Number(prompt("Enter current balance:"));
const choice = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");

switch (choice) {
  case "1":
    console.log(`Your balance is: $${balance}`);
    break;
  case "2": {
    const withdrawAmt = Number(prompt("Enter amount to withdraw:"));
    if (withdrawAmt <= balance) {
      balance -= withdrawAmt;
      console.log(`Withdrew $${withdrawAmt}. New balance: $${balance}`);
    } else {
      console.log("Insufficient balance");
    }
    break;
  }
  case "3": {
    const depositAmt = Number(prompt("Enter amount to deposit:"));
    balance += depositAmt;
    console.log(`Deposited $${depositAmt}. New balance: $${balance}`);
    break;
  }
  default:
    console.log("Invalid operation");
}

// ==================== Q18: FizzBuzz ====================
let output = "";
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    output += "FizzBuzz ";
  } else if (i % 3 === 0) {
    output += "Fizz ";
  } else if (i % 5 === 0) {
    output += "Buzz ";
  } else {
    output += i + " ";
  }
}
console.log(output.trim());

// ==================== Q19: Star Pattern Printer ====================
const rows = Number(prompt("Enter number of rows:"));
for (let i = 1; i <= rows; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += "*";
  }
  console.log(line);
}

// ==================== Q20: Sum of Digits ====================
const numInput = prompt("Enter a number:");
let sum = 0;
for (let i = 0; i < numInput.length; i++) {
  sum += Number(numInput[i]);
}
console.log(`Sum of digits: ${sum}`);