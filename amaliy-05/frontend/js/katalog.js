// frontend/js/katalog.js: xizmatlar katalogi. Ma'lumot endi data.js dan emas, o'z API'imizdan keladi.

const API = "http://localhost:3000/api/xizmatlar";

const konteyner = document.getElementById("konteyner");
const soni = document.getElementById("soni");
const bosh = document.getElementById("bosh");
const holat = document.getElementById("holat");
const qidiruv = document.getElementById("qidiruv");
const kategoriya = document.getElementById("kategoriya");
const saralash = document.getElementById("saralash");
const forma = document.getElementById("qoshishForma");
const formaXabar = document.getElementById("formaXabar");

// Serverdan kelgan ro'yxat shu o'zgaruvchida turadi
let xizmatlar = [];

// ---------- Xabarlarni ko'rsatish ----------

function holatKorsat(matn, xatomi) {
    holat.textContent = matn;
    holat.className = xatomi ? "holat xato" : "holat";
}

function formaXabarKorsat(matn, xatomi) {
    formaXabar.textContent = matn;
    formaXabar.className = xatomi ? "xabar xato" : "xabar togri";
}

// ---------- Serverga so'rov yuborish ----------

// Umumiy so'rov funksiyasi. Xato bo'lsa, tushunarli xabar bilan Error tashlaydi:
// 1) server ishlamasa (tarmoq xatosi), 2) server 400/404 qaytarsa (server yozgan xabar)
async function sorov(url, sozlamalar) {
    let javob;
    try {
        javob = await fetch(url, sozlamalar);
    } catch (e) {
        throw new Error("Serverga ulanib bo'lmadi. backend papkasida 'node server.js' ishga tushganini tekshiring.");
    }

    const malumot = await javob.json().catch(() => ({}));

    if (!javob.ok) {
        throw new Error(malumot.xato || "Server xatosi (" + javob.status + ")");
    }
    return malumot;
}

// Ro'yxatni serverdan yuklab, sahifaga chiqarish
async function yukla() {
    holatKorsat("Yuklanmoqda...", false);
    try {
        xizmatlar = await sorov(API);
        holatKorsat("", false);
        yangila();
    } catch (xato) {
        xizmatlar = [];
        konteyner.innerHTML = "";
        soni.textContent = 0;
        bosh.hidden = true;
        holatKorsat(xato.message, true);
    }
}

// ---------- Kartalarni chiqarish ----------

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
        narx.className = "narx";
        narx.textContent = x.narx.toLocaleString("ru-RU") + " so'm";

        const davomiylik = document.createElement("p");
        davomiylik.textContent = x.davomiylik + " daqiqa";

        const mavjud = document.createElement("p");
        mavjud.textContent = x.mavjud ? "Mavjud" : "Hozircha mavjud emas";

        const tugma = document.createElement("button");
        tugma.className = "ochirish-tugma";
        tugma.textContent = "O'chirish";

        karta.append(rasm, h3, narx, davomiylik, mavjud, tugma);
        konteyner.append(karta);
    });

    soni.textContent = royxat.length;
    bosh.hidden = royxat.length !== 0;
}

// ---------- Qidiruv, filtr, saralash (avvalgidek) ----------

function yangila() {
    const soz = qidiruv.value.trim().toLowerCase();
    const tanlanganKategoriya = kategoriya.value;
    const tartib = saralash.value;

    const natija = xizmatlar.filter(x => {
        const nomMos = x.nomi.toLowerCase().includes(soz);
        const kategoriyaMos = tanlanganKategoriya === "hammasi" || x.kategoriya === tanlanganKategoriya;
        return nomMos && kategoriyaMos;
    });

    if (tartib === "narx-osish") {
        natija.sort((a, b) => a.narx - b.narx);
    } else if (tartib === "narx-kamayish") {
        natija.sort((a, b) => b.narx - a.narx);
    } else if (tartib === "nom") {
        natija.sort((a, b) => a.nomi.localeCompare(b.nomi, "uz"));
    }

    chiqar(natija);
}

qidiruv.addEventListener("input", yangila);
kategoriya.addEventListener("change", yangila);
saralash.addEventListener("change", yangila);

// ---------- O'chirish: DELETE (event delegation bilan) ----------

konteyner.addEventListener("click", async (e) => {
    const tugma = e.target.closest(".ochirish-tugma");
    if (!tugma) {
        return;
    }

    const id = Number(tugma.closest(".karta").dataset.id);
    const xizmat = xizmatlar.find(x => x.id === id);

    // Tasdiqlashdan keyingina so'rov yuboriladi
    if (!confirm("«" + xizmat.nomi + "» xizmatini o'chirasizmi?")) {
        return;
    }

    tugma.disabled = true;
    try {
        await sorov(API + "/" + id, { method: "DELETE" });
        xizmatlar = xizmatlar.filter(x => x.id !== id);
        yangila();
        holatKorsat("«" + xizmat.nomi + "» o'chirildi", false);
    } catch (xato) {
        tugma.disabled = false;
        holatKorsat(xato.message, true);
    }
});

// ---------- Yangi xizmat qo'shish: POST ----------

forma.addEventListener("submit", async (e) => {
    e.preventDefault();

    const davomiylikMatn = document.getElementById("fDavomiylik").value;
    const yangi = {
        nomi: document.getElementById("fNomi").value,
        kategoriya: document.getElementById("fKategoriya").value,
        narx: Number(document.getElementById("fNarx").value),
        davomiylik: davomiylikMatn === "" ? undefined : Number(davomiylikMatn),
        rasm: document.getElementById("fRasm").value,
        mavjud: document.getElementById("fMavjud").checked
    };

    const yuborishTugma = forma.querySelector("button[type='submit']");
    yuborishTugma.disabled = true;
    formaXabarKorsat("Yuborilmoqda...", false);

    try {
        await sorov(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(yangi)
        });
        forma.reset();
        formaXabarKorsat("Xizmat qo'shildi!", false);
        await yukla();   // ro'yxat yangilanadi
    } catch (xato) {
        // 400 bo'lsa, server yozgan xabar shu yerda chiqadi (masalan: "nomi majburiy")
        formaXabarKorsat(xato.message, true);
    } finally {
        yuborishTugma.disabled = false;
    }
});

// Sahifa ochilganda ro'yxatni yuklaymiz
yukla();
