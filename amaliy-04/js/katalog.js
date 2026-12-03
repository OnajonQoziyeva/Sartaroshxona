// js/katalog.js: massiv metodlari va statistika

// map: har bir xizmatdan faqat nomini olib, yangi massiv yasaydi
const nomlar = xizmatlar.map(x => x.nomi);

// filter: faqat mavjud (true) xizmatlarni qoldiradi
const mavjudlar = xizmatlar.filter(x => x.mavjud);

// sort: narx bo'yicha o'sish tartibida (asl massivga tegmaslik uchun nusxa olinadi)
const narxBoyicha = [...xizmatlar].sort((a, b) => a.narx - b.narx);

// reduce: barcha narxlar yig'indisi, keyin o'rtachasi (boshlang'ich qiymat 0)
const jamiNarx = xizmatlar.reduce((yigindi, x) => yigindi + x.narx, 0);
const ortachaNarx = Math.round(jamiNarx / xizmatlar.length);

// reduce: eng katta narxni topish, find: shu narxli xizmatni topish
const engKattaNarx = xizmatlar.reduce((katta, x) => (x.narx > katta ? x.narx : katta), 0);
const engQimmat = xizmatlar.find(x => x.narx === engKattaNarx);

// Statistikani sahifaga chiqarish (faqat textContent)
document.getElementById("jami").textContent = xizmatlar.length;
document.getElementById("ortacha").textContent = ortachaNarx.toLocaleString("ru-RU");
document.getElementById("engQimmat").textContent = engQimmat.nomi;