// Бүх асуултыг авна
const questions = document.querySelectorAll('.question');

// Асуулт бүр дээр давтана
questions.forEach(function (question) {
  const button = question.querySelector('.btn');

  button.addEventListener('click', function () {
    question.classList.toggle('show');
  });
});
