const items = ["Apple","Banana","Orange","Mango","Grapes","Pineapple"];
const list = document.getElementById('list');

function render(items) {
  list.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
}

function filterList() {
  const query = document.getElementById('search').value.toLowerCase();
  render(items.filter(item => item.toLowerCase().includes(query)));
}

render(items);
