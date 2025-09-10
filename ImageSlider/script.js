const images = [
    "https://via.placeholder.com/300x200?text=Image+1",
    "https://via.placeholder.com/300x200?text=Image+2",
    "https://via.placeholder.com/300x200?text=Image+3"
  ];
  let current = 0;
  
  function showImage() {
    document.getElementById('slider').src = images[current];
  }
  
  function nextImage() {
    current = (current + 1) % images.length;
    showImage();
  }
  
  function prevImage() {
    current = (current - 1 + images.length) % images.length;
    showImage();
  }
  