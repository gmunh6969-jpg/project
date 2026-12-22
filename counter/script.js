let count = 0;
const countEl = document.getElementById("count");

function render() {
  countEl.textContent = count;
  countEl.style.color = count > 0 ? "#27ae60" : count < 0 ? "#e74c3c" : "#222";
}

document.getElementById("increase").addEventListener("click", () => { count++; render(); });
document.getElementById("decrease").addEventListener("click", () => { count--; render(); });
document.getElementById("reset").addEventListener("click", () => { count = 0; render(); });

render();
