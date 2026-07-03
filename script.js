// date & time
function showDateTime() {
    document.write("<h3>1. Current Date & Time</h3>");
    document.write(new Date() + "<br><br>");
}
showDateTime(); 
// 2. Greet user using full name
function greetUser(firstName, lastName) {
    document.write("<h3>2. Greeting</h3>");
    document.write("Hello " + firstName + " " + lastName + "!<br><br>");
}
greetUser(prompt("Enter First Name"), prompt("Enter Last Name"));
// 3. Add two numbers
function addNumbers(num1, num2) {
    return num1 + num2;
}
let n1 = +prompt("Enter first number");
let n2 = +prompt("Enter second number");
document.write("<h3>3. Sum</h3>");
document.write("Sum = " + addNumbers(n1, n2) + "<br><br>");
// 4. Calculator
function calculator(num1, num2, operator) {
    switch (operator) {
        case "+":
            return num1 + num2;
        case "-":
            return num1 - num2;
        case "*":
            return num1 * num2;
        case "/":
            return num1 / num2;
        case "%":
            return num1 % num2;
        default:
            return "Invalid Operator";
    }
}
let a = +prompt("Enter first number");
let b = +prompt("Enter second number");
let op = prompt("Enter operator (+,-,*,/,%)");
document.write("<h3>4. Calculator</h3>");
document.write("Result = " + calculator(a, b, op) + "<br><br>");
// 5. Square of a number
function square(num) {
    return num * num;
}
let sq = +prompt("Enter a number");
document.write("<h3>5. Square</h3>");
document.write("Square = " + square(sq) + "<br><br>");
// 6. Factorial
function factorial(num) {
    let fact = 1;
    for (let i = 1; i <= num; i++) {
        fact *= i;
    }
    return fact;
}
let f = +prompt("Enter a number");
document.write("<h3>6. Factorial</h3>");
document.write("Factorial = " + factorial(f) + "<br><br>");
// 7. Counting
function counting(start, end) {
    document.write("<h3>7. Counting</h3>");
    for (let i = start; i <= end; i++) {
        document.write(i + " ");
    }
    document.write("<br><br>");
}
counting(+prompt("Start Number"), +prompt("End Number"));
// 8. Nested Function (Hypotenuse)
function calculateHypotenuse(base, perpendicular) {

    function calculateSquare(num) {
        return num * num;
    }
    return Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
}
let base = +prompt("Enter Base");
let perpendicular = +prompt("Enter Perpendicular");
document.write("<h3>8. Hypotenuse</h3>");
document.write("Hypotenuse = " + calculateHypotenuse(base, perpendicular) + "<br><br>");
// 9. Area 
function rectangleArea(width, height) {
    return width * height;
}
document.write("<h3>9. Rectangle Area</h3>");
document.write("Using Values: " + rectangleArea(10, 5) + "<br>");
let width = 8;
let height = 6;
document.write("Using Variables: " + rectangleArea(width, height) + "<br><br>");
// 10. Palindrome
function isPalindrome(str) {
    let reverse = str.split("").reverse().join("");
    return str === reverse;
}
let word = prompt("Enter a word");
document.write("<h3>10. Palindrome</h3>");
document.write(isPalindrome(word) ? "Palindrome" : "Not Palindrome");
document.write("<br><br>");
// 11. Capitalize First Letter
function capitalizeWords(str) {
    let words = str.split(" ");
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
}
let sentence = prompt("Enter a sentence");
document.write("<h3>11. Capitalize Words</h3>");
document.write(capitalizeWords(sentence) + "<br><br>");
// 12. Longest Word
function longestWord(str) {
    let words = str.split(" ");
    let longest = "";
    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}
let text = prompt("Enter a sentence");
document.write("<h3>12. Longest Word</h3>");
document.write(longestWord(text) + "<br><br>");
// 13. Count Letter 
function countLetter(str, letter) {
    let count = 0;
    for (let ch of str) {
        if (ch.toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}
let string = prompt("Enter a string");
let letter = prompt("Enter a letter");
document.write("<h3>13. Count Letter</h3>");
document.write("Occurrences = " + countLetter(string, letter) + "<br><br>");
// 14. Geometrizer
function calcCircumference(radius) {
    let circumference = 2 * Math.PI * radius;
    document.write("The circumference is " + circumference.toFixed(2) + "<br>");
}
function calcArea(radius) {
    let area = Math.PI * radius * radius;
    document.write("The area is " + area.toFixed(2) + "<br>");
}
let radius = +prompt("Enter radius");
document.write("<h3>14. Geometrizer</h3>");
calcCircumference(radius);
calcArea(radius);