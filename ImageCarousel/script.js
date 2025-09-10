const images = [
    "https://via.placeholder.com/300x200?text=1",
    "https://via.placeholder.com/300x200?text=2",
    "https://via.placeholder.com/300x200?text=3"
  ];
  let current = 0;
  const img = document.getElementById('carousel');
  
  function showCarousel() {
    img.src = images[current];
    current = (current + 1) % images.length;
  }
  setInterval(showCarousel, 2000);
  showCarousel();
  