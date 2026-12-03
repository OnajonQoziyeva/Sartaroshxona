// js/katalog.js: massiv metodlari va statistika

const nomlar = xizmatlar.map(x => x.nomi);
const mavjudlar = xizmatlar.filter(x => x.mavjud);
const narxBoyicha = [...xizmatlar].sort((a, b) => a.narx - b.narx);

const jamiNarx = xizmatlar.reduce((yigindi, x) => yigindi + x.narx, 0);
const ortachaNarx = Math.round(jamiNarx / xizmatlar.length);

const engKattaNarx = xizmatlar.reduce((katta, x) => (x.narx > katta ? x.narx : katta), 0);
const engQimmat = xizmatlar.find(x => x.narx === engKattaNarx);

document.getElementById("jami").textContent = xizmatlar.length;
document.getElementById("ortacha").textContent = ortachaNarx.toLocaleString("ru-RU");
document.getElementById("engQimmat").textContent = engQimmat.nomi;

// ---------- B qism: kartalarni JS orqali chiqarish ----------
const konteyner = document.getElementById("konteyner");
const soni = document.getElementById("soni");
const bosh = document.getElementById("bosh");

function chiqar(royxat) {
    konteyner.innerHTML = "";

    royxat.forEach(x => {
        const karta = document.createElement("article");
        karta.className = "karta";
        karta.dataset.id = x.id;

        const rasm = document.createElement("img");
        rasm.src = x.rasm;
        rasm.alt = x.nomi;

        const h3 = document.createElement("h3");
        h3.textContent = x.nomi;

        const narx = document.createElement("p");
        narx.textContent = x.narx.toLocaleString("ru-RU") + " so'm";

        const holat = document.createElement("p");
        holat.textContent = x.mavjud ? "Mavjud" : "Hozircha mavjud emas";

        const tugma = document.createElement("button");
        tugma.className = "batafsil-tugma";
        tugma.textContent = "Batafsil";

        karta.append(rasm, h3, narx, holat, tugma);
        konteyner.append(karta);
    });

    soni.textContent = royxat.length;
    bosh.hidden = royxat.length !== 0;
}

chiqar(xizmatlar);
// ---------- Qidiruv, filtr va saralash ----------
const qidiruv = document.getElementById("qidiruv");
const kategoriya = document.getElementById("kategoriya");
const saralash = document.getElementById("saralash");

function yangila() {
    const soz = qidiruv.value.trim().toLowerCase();
    const tanlanganKategoriya = kategoriya.value;
    const tartib = saralash.value;

    // 1) Qidiruv va kategoriya bo'yicha filtrlash
    const natija = xizmatlar.filter(x => {
        const nomMos = x.nomi.toLowerCase().includes(soz);
        const kategoriyaMos = tanlanganKategoriya === "hammasi" || x.kategoriya === tanlanganKategoriya;
        return nomMos && kategoriyaMos;
    });

    // 2) Saralash
    if (tartib === "narx-osish") {
        natija.sort((a, b) => a.narx - b.narx);
    } else if (tartib === "narx-kamayish") {
        natija.sort((a, b) => b.narx - a.narx);
    } else if (tartib === "nom") {
        natija.sort((a, b) => a.nomi.localeCompare(b.nomi, "uz"));
    }

    // 3) Natijani chiqarish
    chiqar(natija);
}

qidiruv.addEventListener("input", yangila);
kategoriya.addEventListener("change", yangila);
saralash.addEventListener("change", yangila);