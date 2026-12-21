// backend/server.js: sartaroshxona xizmatlari uchun REST API (Node.js + Express)
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const FAYL = path.join(__dirname, "data.json");

app.use(cors());           // boshqa portdagi frontend so'rov yubora olishi uchun
app.use(express.json());   // so'rov tanasidagi JSON ni req.body ga aylantiradi

// ---------- Yordamchi funksiyalar ----------

// data.json dan o'qish va unga yozish (server qayta ishga tushsa ham ma'lumot yo'qolmaydi)
const oqi = () => JSON.parse(fs.readFileSync(FAYL, "utf8"));
const yoz = (royxat) => fs.writeFileSync(FAYL, JSON.stringify(royxat, null, 2));

// Kelgan ma'lumotni tekshiradi: xato bo'lsa xabar matnini, hammasi to'g'ri bo'lsa null qaytaradi
function tekshir(tana) {
    const { nomi, kategoriya, narx, davomiylik } = tana;
    if (typeof nomi !== "string" || nomi.trim() === "") {
        return "nomi majburiy";
    }
    if (typeof kategoriya !== "string" || kategoriya.trim() === "") {
        return "kategoriya majburiy";
    }
    if (typeof narx !== "number" || !(narx > 0)) {
        return "narx musbat son bo'lishi kerak";
    }
    if (davomiylik !== undefined && !(typeof davomiylik === "number" && davomiylik > 0)) {
        return "davomiylik musbat son bo'lishi kerak";
    }
    return null;
}

// Faqat ruxsat etilgan maydonlarni olib, bo'sh qolganlariga boshlang'ich qiymat beradi
function yigish(tana) {
    return {
        nomi: tana.nomi.trim(),
        kategoriya: tana.kategoriya.trim(),
        narx: tana.narx,
        davomiylik: tana.davomiylik || 30,
        mavjud: tana.mavjud !== false,
        rasm: tana.rasm || "rasmlar/sochOl.jpg",
        teglar: Array.isArray(tana.teglar) ? tana.teglar : []
    };
}

// ---------- Endpointlar ----------

// 1) GET /api/xizmatlar : ro'yxat. ?q=matn berilsa, nomi bo'yicha filtrlanadi
app.get("/api/xizmatlar", (req, res) => {
    let royxat = oqi();
    const q = (req.query.q || "").trim().toLowerCase();
    if (q) {
        royxat = royxat.filter(x => x.nomi.toLowerCase().includes(q));
    }
    res.json(royxat);
});

// 2) GET /api/xizmatlar/:id : bitta xizmat
app.get("/api/xizmatlar/:id", (req, res) => {
    const id = Number(req.params.id);
    const xizmat = oqi().find(x => x.id === id);
    if (!xizmat) {
        return res.status(404).json({ xato: "Xizmat topilmadi" });
    }
    res.json(xizmat);
});

// 3) POST /api/xizmatlar : yangi xizmat qo'shish
app.post("/api/xizmatlar", (req, res) => {
    const tana = req.body || {};
    const xato = tekshir(tana);
    if (xato) {
        return res.status(400).json({ xato });
    }
    const royxat = oqi();
    const yangiId = royxat.reduce((eng, x) => Math.max(eng, x.id), 0) + 1;
    const yangi = { id: yangiId, ...yigish(tana) };
    royxat.push(yangi);
    yoz(royxat);
    res.status(201).json(yangi);
});

// 4) PUT /api/xizmatlar/:id : xizmatni to'liq almashtirish
app.put("/api/xizmatlar/:id", (req, res) => {
    const id = Number(req.params.id);
    const royxat = oqi();
    const indeks = royxat.findIndex(x => x.id === id);
    if (indeks === -1) {
        return res.status(404).json({ xato: "Xizmat topilmadi" });
    }
    const tana = req.body || {};
    const xato = tekshir(tana);
    if (xato) {
        return res.status(400).json({ xato });
    }
    royxat[indeks] = { id, ...yigish(tana) };
    yoz(royxat);
    res.json(royxat[indeks]);
});

// 5) DELETE /api/xizmatlar/:id : xizmatni o'chirish
app.delete("/api/xizmatlar/:id", (req, res) => {
    const id = Number(req.params.id);
    const royxat = oqi();
    const indeks = royxat.findIndex(x => x.id === id);
    if (indeks === -1) {
        return res.status(404).json({ xato: "Xizmat topilmadi" });
    }
    const [ochirilgan] = royxat.splice(indeks, 1);
    yoz(royxat);
    res.json(ochirilgan);
});

// Noto'g'ri yozilgan JSON kelsa, HTML emas, tushunarli JSON xabar qaytaramiz
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ xato: "JSON noto'g'ri yozilgan" });
    }
    next(err);
});

app.listen(PORT, () => {
    console.log("Server ishga tushdi: http://localhost:" + PORT);
});
