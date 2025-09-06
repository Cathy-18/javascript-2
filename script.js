const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "AC") {
      expression = "";
      resultDisplay.textContent = "0";
      expressionDisplay.textContent = "";
    } 
    else if (value === "⌫") {
      expression = expression.slice(0, -1);
      expressionDisplay.textContent = expression;
    }
    else if (value === "=") {
      try {
        let result = eval(expression.replace(/×/g,"*").replace(/÷/g,"/"));
        resultDisplay.textContent = result;
      } catch {
        resultDisplay.textContent = "Error";
      }
    }
    else if (value === "x²") {
      let num = parseFloat(resultDisplay.textContent);
      resultDisplay.textContent = num * num;
    }
    else if (value === "x³") {
      let num = parseFloat(resultDisplay.textContent);
      resultDisplay.textContent = num * num * num;
    }
    else {
      expression += value;
      expressionDisplay.textContent = expression;
    }
  });
});
