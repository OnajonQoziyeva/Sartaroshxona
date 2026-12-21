// frontend/js/tashqi-api.js: tashqi ochiq API (REST Countries, kalit talab qilmaydi) bilan ishlash

const forma = document.getElementById("qidiruvForma");
const nomMaydon = document.getElementById("nom");
const tugma = document.getElementById("qidirTugma");
const holat = document.getElementById("holat");
const natija = document.getElementById("natija");

function holatKorsat(matn, xatomi) {
    holat.textContent = matn;
    holat.className = xatomi ? "holat xato" : "holat";
}

// Topilgan davlatlarni kartalar ko'rinishida chiqarish (har birida 4 tadan ortiq maydon)
function chiqar(davlatlar) {
    natija.innerHTML = "";

    davlatlar.forEach(d => {
        const karta = document.createElement("article");
        karta.className = "karta";

        const bayroq = document.createElement("img");
        bayroq.src = d.flags.png;
        bayroq.alt = "Bayroq: " + d.name.common;

        const nomi = document.createElement("h3");
        nomi.textContent = d.name.common;

        const poytaxt = document.createElement("p");
        poytaxt.textContent = "Poytaxt: " + (d.capital ? d.capital.join(", ") : "yo'q");

        const aholi = document.createElement("p");
        aholi.textContent = "Aholi: " + d.population.toLocaleString("ru-RU") + " kishi";

        const mintaqa = document.createElement("p");
        mintaqa.textContent = "Mintaqa: " + d.region;

        const maydon = document.createElement("p");
        maydon.textContent = "Maydoni: " + Math.round(d.area).toLocaleString("ru-RU") + " km²";

        karta.append(bayroq, nomi, poytaxt, aholi, mintaqa, maydon);
        natija.append(karta);
    });
}

async function qidir(nom) {
    holatKorsat("Yuklanmoqda...", false);
    tugma.disabled = true;     // so'rov ketayotganda tugma vaqtincha o'chiriladi
    natija.innerHTML = "";

    try {
        const res = await fetch("https://restcountries.com/v3.1/name/" + encodeURIComponent(nom));

        if (res.status === 404) {
            throw new Error("«" + nom + "» nomli davlat topilmadi");
        }
        if (!res.ok) {
            throw new Error("Server xatosi: " + res.status);
        }

        const data = await res.json();
        chiqar(data);
        holatKorsat("Topildi: " + data.length + " ta natija", false);
    } catch (xato) {
        // Internet yo'q bo'lsa fetch o'zi TypeError tashlaydi
        if (xato instanceof TypeError) {
            holatKorsat("Internetga ulanib bo'lmadi. Ulanishni tekshirib, qayta urinib ko'ring.", true);
        } else {
            holatKorsat(xato.message, true);
        }
    } finally {
        tugma.disabled = false;
    }
}

forma.addEventListener("submit", (e) => {
    e.preventDefault();
    const nom = nomMaydon.value.trim();
    if (nom === "") {
        holatKorsat("Davlat nomini kiriting", true);
        return;
    }
    qidir(nom);
});
