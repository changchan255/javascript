const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

const MAX_DISPLAY_LENGTH = 20;

buttons.forEach(button => {
    button.addEventListener('click', function () { 
        const value = this.dataset.value;
        handleInput(value);
    });
});

function handleInput(value) {
    const isControl = value === "clear" || value === "delete";

    if (!isControl && display.value.length >= MAX_DISPLAY_LENGTH) {
        return;
    }

    if (!isNaN(value)) {
        appendNumber(value);
    }
    else {
        handleOperator(value);
    }
}

function appendNumber(num) {
    display.value += num;
}

function handleOperator(op) {
    switch(op) {
        case '+':
        case '-':
        case '*':
        case '/':
            display.value += op;
            break;
        case '.':
            handleDecimal();
            break;
        case '=':
            calculate();
            break;
        case '%':
            percentage();
            break;
        case 'exp':
            display.value += '^';
            break;
        case 'clear':
            display.value = '';
            break;
        case 'delete':
            display.value = display.value.slice(0, -1);
            break;
    }
}

function handleDecimal() {
    const lastPart = display.value.split(/[\+\-\*\/]/).pop();
    if (!lastPart.includes('.')) {
        if (lastPart === '') {
            display.value += '0.';
        } else {
            display.value += '.';
        }
    }
}

function calculate() {
    try {
        let expression = display.value.replace(/\^/g, '**').replace(/(\d+)%/g, '($1/100)');
        let result = eval(expression);

        if (!isFinite(result)) {
            display.value = "Error";
            return;
        }

        let resultStr = result.toString();

        if (resultStr.length > MAX_DISPLAY_LENGTH) {
            resultStr = Number(result).toPrecision(MAX_DISPLAY_LENGTH);
        }

        display.value = resultStr;
    } catch {
        display.value = "Error";
    }
}

function percentage() {
    if (display.value === "") return;

    let result = parseFloat(display.value) * 100;
    display.value = result + "%";
}
