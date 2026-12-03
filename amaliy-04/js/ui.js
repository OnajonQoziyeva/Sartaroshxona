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