const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {

    button.addEventListener("click", () => {

        let value = button.innerText;

        // Backspace
        if (value === "C") {
            expression = expression.slice(0, -1);
            display.value = expression;
        }

        // All Clear
        else if (value === "AC") {
            expression = "";
            display.value = "";
        }

        // Percentage
        else if (value === "%") {
            try {
                expression = (eval(expression.replace(/×/g,"*").replace(/÷/g,"/")) / 100).toString();
                display.value = expression;
            } catch {
                display.value = "Error";
                expression = "";
            }
        }

        // Calculate
        else if (value === "=") {

            try {

                let result = expression
                    .replace(/×/g,"*")
                    .replace(/÷/g,"/");

                expression = eval(result).toString();
                display.value = expression;

            } catch {

                display.value = "Error";
                expression = "";

            }

        }

        // Numbers & Operators
        else {

    // Ek number me sirf ek decimal allow
    if (value === ".") {
        let lastNumber = expression.split(/[+\-×÷%]/).pop();

        if (lastNumber.includes(".")) {
            return;
        }
    }

    expression += value;
    display.value = expression;
}

        // Auto Font Resize
        if(display.value.length <= 10){
            display.style.fontSize="36px";
        }
        else if(display.value.length <=15){
            display.style.fontSize="30px";
        }
        else if(display.value.length <=20){
            display.style.fontSize="24px";
        }
        else{
            display.style.fontSize="18px";
        }

        // Auto Scroll
        display.scrollLeft = display.scrollWidth;

    });

});

document.addEventListener("keydown", (e) => {

    let key = e.key;

    if (!isNaN(key) || key === ".") {
        expression += key;
        display.value = expression;
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        if (key === "*") key = "×";
        if (key === "/") key = "÷";

        expression += key;
        display.value = expression;
    }

    else if (key === "Enter") {
        try {
            let result = expression
                .replace(/×/g, "*")
                .replace(/÷/g, "/");

            expression = eval(result).toString();
            display.value = expression;
        } catch {
            display.value = "Error";
            expression = "";
        }
    }

    else if (key === "Backspace") {
        expression = expression.slice(0, -1);
        display.value = expression;
    }

    else if (key === "Escape") {
        expression = "";
        display.value = "";
    }

});