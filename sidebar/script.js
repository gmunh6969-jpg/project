const toggleBtn = document.getElementById("toggle");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

function setOpen(isOpen) {
  sidebar.classList.toggle("open", isOpen);
  overlay.classList.toggle("show", isOpen);
  toggleBtn.setAttribute("aria-expanded", isOpen);
  toggleBtn.textContent = isOpen ? "✕" : "☰";
}

toggleBtn.addEventListener("click", () => {
  setOpen(!sidebar.classList.contains("open"));
});
overlay.addEventListener("click", () => setOpen(false));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") setOpen(false);
});
