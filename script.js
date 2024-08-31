const tempForm = document.getElementById('tempForm');
const result = document.getElementById('result');
const convertedValue = document.getElementById('convertedValue');
const screensaver = document.getElementById('screensaver');

tempForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const temperature = parseFloat(document.getElementById('temperature').value);
    const inputScale = document.getElementById('inputScale').value;
    const outputScale = document.getElementById('outputScale').value;

    if (isNaN(temperature)) {
        alert('Please enter a valid number!');
        return;
    }

    let convertedTemp;

    // Conversion Logic
    if (inputScale === outputScale) {
        convertedTemp = temperature; // No conversion needed
    } else if (inputScale === 'celsius') {
        if (outputScale === 'fahrenheit') {
            convertedTemp = (temperature * 9/5) + 32; // Celsius to Fahrenheit
        } else if (outputScale === 'kelvin') {
            convertedTemp = temperature + 273.15; // Celsius to Kelvin
        }
    } else if (inputScale === 'fahrenheit') {
        if (outputScale === 'celsius') {
            convertedTemp = (temperature - 32) * 5/9; // Fahrenheit to Celsius
        } else if (outputScale === 'kelvin') {
            convertedTemp = (temperature - 32) * 5/9 + 273.15; // Fahrenheit to Kelvin
        }
    } else if (inputScale === 'kelvin') {
        if (outputScale === 'celsius') {
            convertedTemp = temperature - 273.15; // Kelvin to Celsius
        } else if (outputScale === 'fahrenheit') {
            convertedTemp = (temperature - 273.15) * 9/5 + 32; // Kelvin to Fahrenheit
        }
    }

    convertedValue.textContent = `${convertedTemp.toFixed(4)} °${outputScale.charAt(0).toUpperCase()}`;
    result.style.display = 'block';
});
let idleTime = 0;
window.setInterval(() => {
    idleTime++;
    if (idleTime >= 5) {
        screensaver.style.visibility = 'visible';
    }
}, 1000);

window.onmousemove = () => {
    screensaver.style.visibility = 'hidden';
    idleTime = 0;
};
