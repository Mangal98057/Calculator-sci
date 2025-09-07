const input = document.getElementById("inputtext");
const buttons = document.querySelectorAll(".calculator-grid button");
const sciContainer = document.querySelector(".sci-buttons");
const toggleBtn = document.getElementById("toggle-sci");

/* --- Safe Evaluate --- */
function calculate(expression) {
  try {
    expression = expression
      .replace(/π/g, "Math.PI")
      .replace(/\be\b/g, "Math.E") // avoid replacing 'e' inside numbers
      .replace(/√/g, "Math.sqrt")
      .replace(/sin/g, "Math.sin")
      .replace(/cos/g, "Math.cos")
      .replace(/tan/g, "Math.tan")
      .replace(/log/g, "Math.log10")
      .replace(/ln/g, "Math.log")
      .replace(/x²/g, "**2")
      .replace(/\^/g, "**");

    let result = new Function("return " + expression)();
    if (isNaN(result) || !isFinite(result)) return "error";

    // Limit decimals for readability
    return Number(result.toFixed(10));
  } catch (error) {
    return "error";
  }
}

/* --- Handle Button Clicks --- */
function operation(value) {
  if (value === "C") {
    input.value = "";
  } else if (value === "DEL") {
    input.value = input.value.slice(0, -1);
  } else if (value === "=") {
    input.value = calculate(input.value);
  } else if (value !== "Sci" && value !== "Basic") {
    input.value += value;
  }
}

/* --- Attach Events --- */
buttons.forEach((button) => {
  button.addEventListener("click", () => operation(button.innerText));
});

/* --- Toggle Sci Panel --- */
toggleBtn.addEventListener("click", () => {
  sciContainer.classList.toggle("sci-show");
  toggleBtn.innerText = sciContainer.classList.contains("sci-show")
    ? "Basic"
    : "Sci";
});
