const board = document.getElementById('board');
const cards = ['A','A','B','B','C','C','D','D'];
let first = null, second = null;

cards.sort(() => 0.5 - Math.random());
cards.forEach(val => {
  const card = document.createElement('div');
  card.textContent = '?';
  card.style.display = 'inline-block';
  card.style.width = '50px';
  card.style.height = '50px';
  card.style.lineHeight = '50px';
  card.style.margin = '5px';
  card.style.background = '#66a6ff';
  card.style.textAlign = 'center';
  card.style.cursor = 'pointer';
  card.addEventListener('click', () => reveal(card, val));
  board.appendChild(card);
});

function reveal(card, val) {
  if(card.textContent === '?') card.textContent = val;
  if(!first) first = {card, val};
  else if(!second) {
    second = {card, val};
    if(first.val !== second.val) {
      setTimeout(() => {
        first.card.textContent = '?';
        second.card.textContent = '?';
        first = second = null;
      }, 500);
    } else {
      first = second = null;
    }
  }
}
