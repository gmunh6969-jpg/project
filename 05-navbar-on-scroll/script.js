const navbar = document.getElementById('navbar');

// Хуудсыг гүйлгэх бүрт ажиллана
window.addEventListener('scroll', function () {
  // window.scrollY — дээрээс хэдэн пиксел гүйлгэсэн
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
