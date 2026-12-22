// Хоолны жагсаалт
const menu = [
  { name: 'Бууз',       category: 'breakfast', price: 13000, emoji: '🥟', image: 'images/buuz.jpg' },
  { name: 'Омлет',      category: 'breakfast', price: 10000,  emoji: '🍳', image: 'images/omlet.jpg' },
  { name: 'Цуйван',     category: 'lunch',     price: 16000, emoji: '🍜', image: 'images/tsuivan.jpg' },
  { name: 'Шарсан мах', category: 'lunch',     price: 20000, emoji: '🥩', image: 'images/sharsan-makh.jpg' },
  { name: 'Сүүтэй цай', category: 'drink',     price: 1500,  emoji: '🍵', image: 'images/suutei-tsai.jpg' },
  { name: 'Айраг',      category: 'drink',     price: 6700,  emoji: '🥛', image: 'images/airag.jpg' }
];

const menuBox = document.getElementById('menu');

// Өгөгдсөн жагсаалтыг дэлгэцэнд харуулна
function showMenu(items) {
  let html = '';
  items.forEach(function (item) {
    html += '<div class="item">' +
              '<div class="photo">' +
                '<img src="' + item.image + '" alt="' + item.name + '" ' +
                  'onerror="this.parentNode.innerHTML=\'<span class=&quot;emoji&quot;>' + item.emoji + '</span>\'">' +
              '</div>' +
              '<h3>' + item.name + '</h3>' +
              '<p class="price">' + item.price + '₮</p>' +
            '</div>';
  });
  menuBox.innerHTML = html;
}

// Товч бүр дээр дарахад шүүнэ
const buttons = document.querySelectorAll('.buttons button');
buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    const category = button.dataset.cat;
    if (category === 'all') {
      showMenu(menu);
    } else {
      const filtered = menu.filter(function (item) {
        return item.category === category;
      });
      showMenu(filtered);
    }
  });
});

showMenu(menu);
