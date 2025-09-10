function rollDice() {
    const dice1 = Math.floor(Math.random()*6)+1;
    const dice2 = Math.floor(Math.random()*6)+1;
    document.getElementById('diceResult').textContent = `Dice 1: ${dice1}, Dice 2: ${dice2}`;
  }
  