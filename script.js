const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";

function calculate() {
    try {
        if (!expression || !/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        let result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        expression = String(Number(result.toPrecision(12)));
        display.value = expression;

    } catch {
        display.value = "Error";
        expression = "";
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            expression = "";
            display.value = "";
        }

        else if (action === "delete") {
            expression = expression.slice(0, -1);
            display.value = expression;
        }

        else if (action === "calculate") {
            calculate();
        }

        else if (value) {
            expression += value;
            display.value = expression;
        }

    });
});

// Keyboard support
document.addEventListener("keydown", (event) => {

    if (/^[0-9+\-*/%.]$/.test(event.key)) {
        expression += event.key;
        display.value = expression;
    }

    else if (event.key === "Enter" || event.key === "=") {
        calculate();
    }

    else if (event.key === "Backspace") {
        expression = expression.slice(0, -1);
        display.value = expression;
    }

    else if (event.key === "Escape") {
        expression = "";
        display.value = "";
    }

});
