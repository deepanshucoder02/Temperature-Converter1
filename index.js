// Get DOM elements
const celsiusInput = document.getElementById('celsius');
const fahrenheitInput = document.getElementById('fahrenheit');
const swapBtn = document.getElementById('swap-btn');
const formulaText = document.getElementById('formula-text');

// Conversion direction (true: C to F, false: F to C)
let conversionDirection = true;

// Update formula display
function updateFormula() {
    if (conversionDirection) {
        formulaText.textContent = "°F = (°C × 9/5) + 32";
    } else {
        formulaText.textContent = "°C = (°F - 32) × 5/9";
    }
}

// Convert Celsius to Fahrenheit
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

// Convert Fahrenheit to Celsius
function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}

// Update Fahrenheit input based on Celsius input
celsiusInput.addEventListener('input', function() {
    if (conversionDirection) {
        const celsiusValue = parseFloat(this.value);
        if (!isNaN(celsiusValue)) {
            const fahrenheitValue = celsiusToFahrenheit(celsiusValue);
            fahrenheitInput.value = fahrenheitValue.toFixed(2);
        } else {
            fahrenheitInput.value = '';
        }
    }
});

// Update Celsius input based on Fahrenheit input
fahrenheitInput.addEventListener('input', function() {
    if (!conversionDirection) {
        const fahrenheitValue = parseFloat(this.value);
        if (!isNaN(fahrenheitValue)) {
            const celsiusValue = fahrenheitToCelsius(fahrenheitValue);
            celsiusInput.value = celsiusValue.toFixed(2);
        } else {
            celsiusInput.value = '';
        }
    }
});

// Swap conversion direction
swapBtn.addEventListener('click', function() {
    conversionDirection = !conversionDirection;
    
    // Swap placeholders
    const celsiusPlaceholder = celsiusInput.placeholder;
    celsiusInput.placeholder = fahrenheitInput.placeholder;
    fahrenheitInput.placeholder = celsiusPlaceholder;
    
    // Swap labels
    const celsiusLabel = document.querySelector('label[for="celsius"]');
    const fahrenheitLabel = document.querySelector('label[for="fahrenheit"]');
    const celsiusLabelText = celsiusLabel.textContent;
    celsiusLabel.textContent = fahrenheitLabel.textContent;
    fahrenheitLabel.textContent = celsiusLabelText;
    
    // Update formula
    updateFormula();
    
    // Clear inputs
    celsiusInput.value = '';
    fahrenheitInput.value = '';
    
    // Focus on the input that is now the source
    if (conversionDirection) {
        celsiusInput.focus();
    } else {
        fahrenheitInput.focus();
    }
});

// Initialize the converter
updateFormula();