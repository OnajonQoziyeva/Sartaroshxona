// js/ui.js: modal oyna (event delegation bilan)

const modal = document.getElementById("modal");
const katalogKonteyner = document.getElementById("konteyner");

// Bu sahifada modal bo'lmasa (masalan, aloqa.html), kod ishlamaydi
if (modal && katalogKonteyner) {
    const modalYopishTugma = document.getElementById("modalYopish");

    // Tanlangan xizmat ma'lumotlarini modalga yozib, ochish
    function modalOch(xizmat) {
        const rasm = document.getElementById("modalRasm");
        rasm.src = xizmat.rasm;
        rasm.alt = xizmat.nomi;

        document.getElementById("modalNomi").textContent = xizmat.nomi;
        document.getElementById("modalNarx").textContent = "Narxi: " + xizmat.narx.toLocaleString("ru-RU") + " so'm";
        document.getElementById("modalDavomiylik").textContent = "Davomiyligi: " + xizmat.davomiylik + " daqiqa";
        document.getElementById("modalKategoriya").textContent = "Kategoriya: " + xizmat.kategoriya;
        document.getElementById("modalHolat").textContent = xizmat.mavjud ? "Mavjud" : "Hozircha mavjud emas";
        document.getElementById("modalTeglar").textContent = "Teglar: " + xizmat.teglar.join(", ");

        modal.hidden = false;
    }

    function modalYop() {
        modal.hidden = true;
    }

    // Event delegation: bitta tinglovchi ota konteynerda
    katalogKonteyner.addEventListener("click", (e) => {
        const tugma = e.target.closest(".batafsil-tugma");
        if (!tugma) {
            return; // "Batafsil" tugmasi bosilmagan
        }
        const karta = tugma.closest(".karta");
        const id = Number(karta.dataset.id);
        const xizmat = xizmatlar.find(x => x.id === id);
        modalOch(xizmat);
    });

    // Yopish: 1) × tugmasi
    modalYopishTugma.addEventListener("click", modalYop);

    // 2) fon ustiga bosish
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modalYop();
        }
    });

    // 3) Escape tugmasi
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            modalYop();
        }
    });
}
// ---------- Forma tekshiruvi (aloqa.html) ----------
const forma = document.getElementById("navbatForma");

// Bu sahifada forma bo'lmasa (masalan, katalog.html), kod ishlamaydi
if (forma) {
    const ism = document.getElementById("ism");
    const telefon = document.getElementById("telefon");
    const email = document.getElementById("email");
    const sana = document.getElementById("sana");
    const izoh = document.getElementById("izoh");
    const qoidalar = document.getElementById("qoidalar");
    const muvaffaqiyat = document.getElementById("muvaffaqiyat");

    // Maydon ostiga xato matnini yozadi (matn bo'sh bo'lsa, xato tozalanadi)
    function xatoYoz(maydon, matn) {
        document.getElementById(maydon + "Xato").textContent = matn;
    }

    forma.addEventListener("submit", (e) => {
        e.preventDefault(); // formaning avtomatik yuborilishini to'xtatadi
        muvaffaqiyat.hidden = true;
        let hammasiTogri = true;

        // 1. Ism: bo'sh emas, 3 dan 50 gacha belgi
        const ismQiymat = ism.value.trim();
        if (ismQiymat === "") {
            xatoYoz("ism", "Ismni kiriting");
            hammasiTogri = false;
        } else if (ismQiymat.length < 3 || ismQiymat.length > 50) {
            xatoYoz("ism", "Ism 3 tadan 50 tagacha belgidan iborat bo'lsin");
            hammasiTogri = false;
        } else {
            xatoYoz("ism", "");
        }

        // 2. Telefon: +998 va 9 ta raqam
        const telefonQiymat = telefon.value.trim();
        if (telefonQiymat === "") {
            xatoYoz("telefon", "Telefon raqamini kiriting");
            hammasiTogri = false;
        } else if (!/^\+998[0-9]{9}$/.test(telefonQiymat)) {
            xatoYoz("telefon", "Format: +998XXXXXXXXX (masalan, +998901234567)");
            hammasiTogri = false;
        } else {
            xatoYoz("telefon", "");
        }

        // 3. Email: ixtiyoriy, lekin yozilsa formati to'g'ri bo'lsin
        const emailQiymat = email.value.trim();
        if (emailQiymat !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailQiymat)) {
            xatoYoz("email", "Email noto'g'ri, masalan: misol@gmail.com");
            hammasiTogri = false;
        } else {
            xatoYoz("email", "");
        }

        // 4. Sana: tanlangan bo'lsin
        if (sana.value === "") {
            xatoYoz("sana", "Tashrif sanasini tanlang");
            hammasiTogri = false;
        } else {
            xatoYoz("sana", "");
        }

        // 5. Izoh: ixtiyoriy, lekin 200 belgidan oshmasin
        if (izoh.value.length > 200) {
            xatoYoz("izoh", "Izoh 200 belgidan oshmasin (hozir: " + izoh.value.length + ")");
            hammasiTogri = false;
        } else {
            xatoYoz("izoh", "");
        }

        // 6. Qoidalar: belgilangan bo'lsin
        if (!qoidalar.checked) {
            xatoYoz("qoidalar", "Davom etish uchun qoidalarga rozi bo'ling");
            hammasiTogri = false;
        } else {
            xatoYoz("qoidalar", "");
        }

        // Hammasi to'g'ri bo'lsa: muvaffaqiyat xabari va formani tozalash
        if (hammasiTogri) {
            muvaffaqiyat.textContent = "Rahmat, " + ismQiymat + "! Siz navbatga yozildingiz.";
            muvaffaqiyat.hidden = false;
            forma.reset();
        }
    });
}
// ---------- Tungi rejim (tanlov localStorage da saqlanadi) ----------
const temaTugma = document.getElementById("temaTugma");

if (temaTugma) {
    // Sahifa ochilganda saqlangan tanlovni tiklash
    if (localStorage.getItem("tema") === "tungi") {
        document.body.classList.add("tungi");
        temaTugma.textContent = "Kunduzgi rejim";
    }

    temaTugma.addEventListener("click", () => {
        document.body.classList.toggle("tungi");
        const tungiMi = document.body.classList.contains("tungi");

        localStorage.setItem("tema", tungiMi ? "tungi" : "kunduzgi");
        temaTugma.textContent = tungiMi ? "Kunduzgi rejim" : "Tungi rejim";
    });
}