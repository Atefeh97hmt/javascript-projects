let startTime;

function startGame() {
  document.getElementById('message').textContent = '';
  document.getElementById('box').style.display = 'none';
  const randomTime = Math.random() * 3000 + 1000; // 1-4 sec
  setTimeout(() => {
    const box = document.getElementById('box');
    box.style.display = 'block';
    startTime = new Date().getTime();
  }, randomTime);
}

function clickedBox() {
  const endTime = new Date().getTime();
  const reactionTime = (endTime - startTime) / 1000;
  document.getElementById('message').textContent = `Your reaction time: ${reactionTime.toFixed(2)} seconds`;
  document.getElementById('box').style.display = 'none';
}
