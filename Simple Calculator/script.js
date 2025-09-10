let result = '';

function press(value) {
  result += value;
  document.getElementById('result').value = result;
}

function clearResult() {
  result = '';
  document.getElementById('result').value = '';
}

function deleteLast() {
  result = result.slice(0, -1);
  document.getElementById('result').value = result;
}

function calculate() {
  try {
    result = eval(result).toString();
    document.getElementById('result').value = result;
  } catch {
    document.getElementById('result').value = 'Error';
    result = '';
  }
}
