const tempForm = document.getElementById('tempForm');
const result = document.getElementById('result');
const convertedValue = document.getElementById('convertedValue');
const screensaver = document.getElementById('screensaver');

tempForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const temperature = parseFloat(document.getElementById('temperature').value);
    const scale = document.getElementById('scale').value;

    if (isNaN(temperature)) {
        alert('Please enter a valid number!');
        return;
    }

    let convertedTemp;

    switch (scale) {
        case 'fahrenheit':
            convertedTemp = (temperature - 32) * 5/9;
            convertedValue.textContent = `${convertedTemp.toFixed(4)} °C`;
            break;
        case 'celsius':
            convertedTemp = (temperature * 9/5) + 32;
            convertedValue.textContent = `${convertedTemp.toFixed(4)} °F`;
            break;
        case 'kelvin':
            convertedTemp = temperature - 273.15;
            convertedValue.textContent = `${convertedTemp.toFixed(4)} °C`;
            break;
    }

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
