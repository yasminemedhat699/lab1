// 1
function getType(value) {
    return typeof value;
}

// 2
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

// 3
function isValueNaN(value) {
    return isNaN(value);
}

// 4
function isEven(num) {
    return num % 2 === 0;
}

// 5
function concatStrings(str1, str2) {
    return str1 + " " + str2;
}

// 6
function toUpper(str) {
    return str.toUpperCase();
}

// 7
function charAtIndex(str, index) {
    return str[index];
}

// 8
function greet(name) {
    return "Hello , " + name;
}

// 9
function isNullOrUndefined(value) {
    return value === null || value === undefined;
}

// 10
function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 11
function checkNumber(num) {
    if (num > 0) return "Positive";
    if (num < 0) return "Negative";
    return "Zero";
}

// 12
function safeEval(expression) {
    try {
        return eval(expression);
    } catch (error) {
        return "Invalid Expression";
    }
}