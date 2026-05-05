const expressionElement = document.getElementById("expression");
const displayElement = document.getElementById("display");
let expression = "";
let result = "";
let lastEquation = "";

function updateDisplay() {
  expressionElement.textContent = lastEquation || expression || "0";
  displayElement.textContent = result || expression || "0";
}

function append(value) {
  if (result && expression === result) {
    if (/[0-9.]/.test(value)) {
      expression = value;
    } else {
      expression = `${result}${value}`;
    }
    result = "";
    lastEquation = "";
  } else if (expression === "0" && value !== ".") {
    expression = value;
  } else {
    expression += value;
  }
  updateDisplay();
}

function clearDisplay() {
  expression = "";
  result = "";
  lastEquation = "";
  updateDisplay();
}

function deleteLast() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function toggleSign() {
  if (!expression || expression === "0") return;
  if (expression.startsWith("-")) {
    expression = expression.slice(1);
  } else {
    expression = `-${expression}`;
  }
  result = "";
  updateDisplay();
}

function calculate() {
  if (!expression) return;

  try {
    lastEquation = expression;
    const sanitized = expression
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/%/g, "/100");
    result = String(Function(`return ${sanitized}`)());
    expression = result;
  } catch {
    result = "Error";
  }
  updateDisplay();
}

updateDisplay();
