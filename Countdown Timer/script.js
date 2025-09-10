let interval;

function startTimer() {
  clearInterval(interval); // توقف تایمر قبلی
  const minutes = parseInt(document.getElementById('minutes').value);
  let time = minutes * 60; // تبدیل دقیقه به ثانیه

  interval = setInterval(() => {
    const min = Math.floor(time / 60);
    const sec = time % 60;
    document.getElementById('timer').textContent = `${min.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
    if(time <= 0) clearInterval(interval);
    time--;
  }, 1000);
}
