const text = "Hello! This is a typing effect.";
let index = 0;

function type() {
  if(index < text.length) {
    document.getElementById('typing').textContent += text[index];
    index++;
    setTimeout(type, 100);
  }
}

type();
