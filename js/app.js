class Calculator {
  constructor(element) {
    this.element = element;
    this.result = element.querySelector(".result");
    this.expression = element.querySelector(".expression");
    this.current = "0";
    this.previous = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.justEvaluated = false;
    this.bind();
    this.render();
  }

  bind() {
    this.element.querySelectorAll("button").forEach(button => {
      button.addEventListener("click", () => {
        if (button.dataset.number !== undefined) this.inputNumber(button.dataset.number);
        else if (button.dataset.operator && button.dataset.operator !== "=") this.chooseOperator(button.dataset.operator);
        else if (button.dataset.action === "equals" || button.dataset.operator === "=") this.calculate();
        else if (button.dataset.action === "clear") this.clear();
        else if (button.dataset.action === "delete") this.delete();
        else if (button.dataset.action === "percent") this.percent();
      });
    });
  }

  inputNumber(number) {
    if (this.justEvaluated && !this.operator) {
      this.current = "0";
      this.justEvaluated = false;
    }
    if (this.waitingForOperand) {
      this.current = number === "." ? "0." : number === "00" ? "0" : number;
      this.waitingForOperand = false;
    } else if (number === ".") {
      if (!this.current.includes(".")) this.current += ".";
    } else if (number === "00") {
      if (this.current !== "0") this.current += "00";
    } else {
      this.current = this.current === "0" ? number : this.current + number;
    }
    this.render();
  }

  chooseOperator(nextOperator) {
    const inputValue = Number(this.current);
    if (this.operator && !this.waitingForOperand) {
      const result = this.compute(this.previous, inputValue, this.operator);
      if (result === null) return this.showError();
      this.current = this.format(result);
      this.previous = result;
    } else {
      this.previous = inputValue;
    }
    this.operator = nextOperator;
    this.waitingForOperand = true;
    this.justEvaluated = false;
    this.render();
  }

  calculate() {
    if (!this.operator || this.previous === null) return;
    const right = Number(this.current);
    const left = this.previous;
    const op = this.operator;
    const result = this.compute(left, right, op);
    if (result === null) return this.showError();
    this.expression.textContent = `${this.format(left)} ${op} ${this.format(right)} =`;
    this.current = this.format(result);
    this.previous = null;
    this.operator = null;
    this.waitingForOperand = true;
    this.justEvaluated = true;
    this.render(false);
  }

  compute(a, b, op) {
    let value;
    switch (op) {
      case "+": value = a + b; break;
      case "−": value = a - b; break;
      case "×": value = a * b; break;
      case "÷": if (b === 0) return null; value = a / b; break;
      default: return b;
    }
    return Number.isFinite(value) ? value : null;
  }

  percent() {
    const value = Number(this.current) / 100;
    this.current = this.format(value);
    this.render();
  }

  delete() {
    if (this.waitingForOperand || this.justEvaluated) {
      this.current = "0";
      this.waitingForOperand = false;
      this.justEvaluated = false;
    } else {
      this.current = this.current.length > 1 ? this.current.slice(0, -1) : "0";
      if (this.current === "-") this.current = "0";
    }
    this.render();
  }

  clear() {
    this.current = "0";
    this.previous = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.justEvaluated = false;
    this.expression.textContent = "";
    this.render();
  }

  format(value) {
    if (!Number.isFinite(value)) return "Error";
    return String(Number.parseFloat(value.toPrecision(11)));
  }

  showError() {
    this.current = "Error";
    this.previous = null;
    this.operator = null;
    this.waitingForOperand = true;
    this.expression.textContent = "Cannot divide by zero";
    this.render(false);
  }

  render(clearExpression = true) {
    this.result.textContent = this.current;
    if (clearExpression && !this.justEvaluated) {
      this.expression.textContent = this.operator && this.previous !== null
        ? `${this.format(this.previous)} ${this.operator}`
        : "";
    }
  }
}

const calculators = [...document.querySelectorAll("[data-calculator]")].map(el => new Calculator(el));

// Keyboard controls target both calculators, so either visual version stays in sync.
document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  let key = event.key;
  const map = { "*": "×", "/": "÷", "-": "−", "Enter": "=", "=": "=", "Backspace": "DEL", "Escape": "AC", "Delete": "AC" };
  if (map[key]) key = map[key];
  const supported = /^[0-9.]$/.test(key) || ["00","+", "−", "×", "÷", "=", "DEL", "AC", "%"].includes(key);
  if (!supported) return;
  if (document.activeElement && ["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) return;
  event.preventDefault();
  calculators.forEach(calc => {
    if (/^[0-9.]$/.test(key)) calc.inputNumber(key);
    else if (key === "+") calc.chooseOperator("+");
    else if (["−","×","÷"].includes(key)) calc.chooseOperator(key);
    else if (key === "=") calc.calculate();
    else if (key === "DEL") calc.delete();
    else if (key === "AC") calc.clear();
    else if (key === "%") calc.percent();
  });
});
