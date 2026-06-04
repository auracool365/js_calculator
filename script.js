const display = document.getElementById("display");
let expression = "";
let lastInput = "";

// Number buttons
document.querySelectorAll(".btn-number").forEach((button) => {
  button.addEventListener("click", function () {
    const number = this.getAttribute("data-number");
    expression += number;
    lastInput = number;
    updateDisplay();
  });
});

// Operator buttons
document.querySelectorAll(".btn-operator").forEach((button) => {
  button.addEventListener("click", function () {
    const operator = this.getAttribute("data-operator");

    // Prevent multiple operators in a row
    if (lastInput === "") return;

    // Handle power operator specially
    if (operator === "^") {
      expression += "**";
    } else {
      expression += operator;
    }

    lastInput = "";
    updateDisplay();
  });
});

// Decimal button
document.getElementById("decimal").addEventListener("click", function () {
  if (lastInput === "") {
    expression += "0.";
    lastInput = "0.";
  } else if (!lastInput.includes(".")) {
    expression += ".";
    lastInput += ".";
  }
  updateDisplay();
});

// Equals button
document.getElementById("equals").addEventListener("click", function () {
  if (expression === "") return;

  try {
    // Replace operators with JavaScript equivalents
    let sanitized = expression
      .replace(/÷/g, "/")
      .replace(/×/g, "*")
      .replace(/−/g, "-");

    const result = eval(sanitized);
    expression = result.toString();
    lastInput = result.toString();
    updateDisplay();
  } catch (error) {
    display.textContent = "Error";
    expression = "";
    lastInput = "";
  }
});

// Clear button
document.getElementById("clear").addEventListener("click", function () {
  expression = "";
  lastInput = "";
  updateDisplay();
});

// Backspace button
document.getElementById("backspace").addEventListener("click", function () {
  if (expression === "") return;

  expression = expression.slice(0, -1);
  lastInput = lastInput.slice(0, -1);
  updateDisplay();
});

// Keyboard support
document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (/[0-9.]/.test(key)) {
    event.preventDefault();
    document.querySelector(`[data-number="${key}"]`)?.click();
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    event.preventDefault();
    document.querySelector(`[data-operator="${key}"]`)?.click();
  } else if (key === "%") {
    event.preventDefault();
    document.querySelector(`[data-operator="%"]`)?.click();
  } else if (key === "^") {
    event.preventDefault();
    document.querySelector(`[data-operator="^"]`)?.click();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    document.getElementById("equals").click();
  } else if (key === "Backspace") {
    event.preventDefault();
    document.getElementById("backspace").click();
  } else if (key === "Escape" || key === "c" || key === "C") {
    event.preventDefault();
    document.getElementById("clear").click();
  }
});

function updateDisplay() {
  display.textContent = expression || "0";
}
