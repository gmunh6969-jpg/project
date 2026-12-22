// Сэтгэгдлүүдийн жагсаалт
const reviews = [
  { name: 'tembu', job: 'cs Ropz', text: 'Ez match ' },
  { name: 'Amina', job: 'Val Tenz', text: 'Low ping' },
  { name: 'Hosoo', job: 'cs couch', text: 'Nice servers.' }
];

// HTML элементүүдийг авна
const author = document.getElementById('author');
const job = document.getElementById('job');
const info = document.getElementById('info');

let current = 0; // одоо харагдаж буй сэтгэгдлийн дугаар

// Сэтгэгдлийг дэлгэцэнд харуулах функц
function showReview() {
  const review = reviews[current];
  author.textContent = review.name;
  job.textContent = review.job;
  info.textContent = review.text;
}

document.getElementById('next').addEventListener('click', function () {
  current++;
  if (current > reviews.length - 1) current = 0; // төгсгөлд хүрвэл эхлэл рүү
  showReview();
});

document.getElementById('prev').addEventListener('click', function () {
  current--;
  if (current < 0) current = reviews.length - 1;
  showReview();
});

document.getElementById('random').addEventListener('click', function () {
  current = Math.floor(Math.random() * reviews.length);
  showReview();
});

showReview(); // хуудас нээгдэхэд эхнийг харуулна
