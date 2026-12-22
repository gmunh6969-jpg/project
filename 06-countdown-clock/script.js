// Зорилтот огноо: 2027 оны 1-р сарын 1
// (Сар 0-ээс эхэлдэг тул 0 = 1-р сар)
const target = new Date(2027, 0, 1);

function updateClock() {
  const now = new Date();
  const diff = target - now; // миллисекундээр зөрүү

  // Миллисекундийг өдөр, цаг, минут, секунд болгоно
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const seconds = Math.floor(diff / 1000) % 60;

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}

updateClock();
setInterval(updateClock, 1000); // секунд бүр шинэчилнэ
