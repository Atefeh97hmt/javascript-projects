function convertTemp() {
  const input = document.getElementById('inputTemp').value;
  const unit = document.getElementById('unit').value;
  const resultDiv = document.getElementById('result');

  if (input === '') {
    resultDiv.textContent = "Please enter a value!";
    return;
  }

  let result;

  if (unit === 'C') {
    result = (input * 9/5) + 32;
    resultDiv.textContent = `${input}°C = ${result.toFixed(2)}°F`;
  } else {
    result = (input - 32) * 5/9;
    resultDiv.textContent = `${input}°F = ${result.toFixed(2)}°C`;
  }
}
