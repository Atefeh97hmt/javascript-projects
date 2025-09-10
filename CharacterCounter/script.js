function countChars() {
  const text = document.getElementById("textInput").value;
  document.getElementById("counter").textContent = `${text.length} characters`;
}
