const display = document.getElementById("display");

// Add value to display
function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        const expression = display.value;

        // Allow only calculator characters
        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid Input");
        }

        if (!expression.trim()) {
            return;
        }

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid Calculation");
        }

        display.value = Number(result.toPrecision(12));

    } catch (error) {
        display.value = "Error";
    }
}
