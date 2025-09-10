function convert() {
    const usd = parseFloat(document.getElementById('usd').value);
    const rate = 0.92; // نرخ ثابت USD → EUR
    document.getElementById('result').textContent = `EUR: ${(usd*rate).toFixed(2)}`;
  }
  