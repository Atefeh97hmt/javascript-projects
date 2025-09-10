function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100; // cm to m
  const resultDiv = document.getElementById("result");

  if (!weight || !height) {
    resultDiv.textContent = "Please enter valid values!";
    return;
  }

  const bmi = weight / (height * height);
  let status = "";

  if (bmi < 18.5) status = "Underweight";
  else if (bmi < 24.9) status = "Normal weight";
  else if (bmi < 29.9) status = "Overweight";
  else status = "Obese";

  resultDiv.textContent = `BMI: ${bmi.toFixed(2)} (${status})`;
}
