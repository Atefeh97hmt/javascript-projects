let views = parseInt(localStorage.getItem('views') || 0);
views++;
localStorage.setItem('views', views);
document.getElementById('views').textContent = views;
