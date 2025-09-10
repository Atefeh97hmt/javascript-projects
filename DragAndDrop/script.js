const drag = document.getElementById('drag');
const drop = document.getElementById('drop');

drag.addEventListener('dragstart', e => e.dataTransfer.setData('text', e.target.id));
drop.addEventListener('dragover', e => e.preventDefault());
drop.addEventListener('drop', e => {
  e.preventDefault();
  const id = e.dataTransfer.getData('text');
  e.target.appendChild(document.getElementById(id));
});
