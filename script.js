let currentInput = "0";
let previousInput = "";
let operation = null;

const display = document.getElementById("display");

function updateDisplay() {
  display.textContent = currentInput;
}

function appendNumber(number) {
  if (currentInput === "0") {
    currentInput = number;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

function appendDecimal() {
  if (!currentInput.includes(".")) {
    currentInput += ".";
    updateDisplay();
  }
}

function appendOperator(op) {
  if (operation !== null) calculate();
  previousInput = currentInput;
  operation = op;
  currentInput = "0";
}

function calculate() {
  let result;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  if (isNaN(prev)) return;

  switch (operation) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      result = prev / current;
      break;
    default:
      return;
  }

  currentInput = result.toString();
  operation = null;
  updateDisplay();
}

function clearDisplay() {
  currentInput = "0";
  previousInput = "";
  operation = null;
  updateDisplay();
}
