const talbar = document.querySelector("#talbar");
const chek = document.querySelector("#chek");
const nemeh = document.querySelector("#nemeh");
const ustgah = document.querySelector("#ustgah");
const bugd = document.querySelector("#bugd");
const chukhalTovch = document.querySelector("#chukhalTovch");
const zurag = document.querySelector("#zurag");
const toolol = document.querySelector("#toolol");

// Өгөгдөл: эхэндээ 3 ажил
let ajiluud = [
  { ner: "Лабын ажил хийх", chukhal: true },
  { ner: "Ном унших", chukhal: false },
  { ner: "Шалгалтанд бэлдэх", chukhal: true }
];
let shuultuur = "bugd";

// Дэлгэцийг зөвхөн энэ функц зурна
function render() {
  let kharuulakh = ajiluud;
  if (shuultuur === "chukhal") {
    kharuulakh = ajiluud.filter(function (ajil) {
      return ajil.chukhal;
    });
  }

  zurag.innerHTML = "";
  kharuulakh.forEach(function (ajil) {
    const li = document.createElement("li");
    // textContent: хэрэглэгч < > тэмдэг бичсэн ч энгийн текст хэвээр гарна
    li.textContent = ajil.chukhal ? ajil.ner + " (чухал)" : ajil.ner;
    zurag.appendChild(li);
  });

  const chukhalToo = ajiluud.filter(function (ajil) {
    return ajil.chukhal;
  }).length;
  toolol.textContent = "Нийт " + ajiluud.length + " ажил, үүнээс " + chukhalToo + " нь чухал";
}

nemeh.addEventListener("click", function () {
  const ner = talbar.value.trim();
  if (ner === "") {
    return; // хоосон бол нэмэхгүй
  }
  ajiluud.push({ ner: ner, chukhal: chek.checked });
  talbar.value = "";
  chek.checked = false;
  render();
});

ustgah.addEventListener("click", function () {
  ajiluud.pop();
  render();
});

bugd.addEventListener("click", function () {
  shuultuur = "bugd";
  render();
});

chukhalTovch.addEventListener("click", function () {
  shuultuur = "chukhal";
  render();
});

render();
