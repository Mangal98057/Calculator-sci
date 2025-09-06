const input = document.getElementById('inputtext');
const buttons = document.querySelectorAll('button');
const sciContainer = document.querySelector('.sci-buttons');
const toggleBtn = document.getElementById('toggle-sci');

function calculate(expression) {
    try {
        expression = expression
            .replace(/π/g, "Math.PI")
            .replace(/e/g, "Math.E")
            .replace(/√/g, "Math.sqrt")
            .replace(/sin/g, "Math.sin")
            .replace(/cos/g, "Math.cos")
            .replace(/tan/g, "Math.tan")
            .replace(/log/g, "Math.log10")
            .replace(/ln/g, "Math.log")
            .replace(/x²/g, "**2")
            .replace(/\^/g, "**");

        return new Function('return ' + expression)();
    } catch (error) {
        return 'error';
    }
}

function operation(buttonValue) {
    if (buttonValue === 'C') {
        input.value = '';
    } else if (buttonValue === 'DEL') {
        input.value = input.value.slice(0, -1);
    } else if (buttonValue === '=') {
        input.value = calculate(input.value);
    } else if (buttonValue !== 'Sci') {
        input.value += buttonValue;
    }
}

buttons.forEach(button => {
    button.addEventListener('click', function () {
        operation(this.innerText);
    });
});

// Toggle scientific mode
toggleBtn.addEventListener('click', () => {
    sciContainer.classList.toggle('sci-show');
    toggleBtn.innerText = sciContainer.classList.contains('sci-show') ? "Basic" : "Sci";
});
