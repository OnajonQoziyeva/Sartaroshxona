# 5-amaliy ish: Tashqi API bilan ishlash va o'z REST API'ni yaratish

**Talaba:** Qo'ziyeva Onajon
**Guruh:** 943-24

## Loyiha mavzusi

Kallavoy sartaroshxonasi veb-sayti. 4-amaliy ishdagi `data.js` massivi endi serverdan keladi: xizmatlar ro'yxati (`/api/xizmatlar`) Node.js + Express yordamida yozilgan o'z REST API'imda saqlanadi.

## Tuzilma

```
amaliy-05/
├── frontend/
│   ├── index.html          xizmatlar katalogi (o'z API'dan o'qiydi)
│   ├── api-sahifa.html     tashqi API sahifasi (REST Countries)
│   ├── css/style.css
│   ├── rasmlar/            4-amaliy ishdagi rasmlar (nusxa)
│   └── js/
│       ├── tashqi-api.js   tashqi API bilan ishlash
│       └── katalog.js      o'z API'imizdan o'qish, qo'shish, o'chirish
├── backend/
│   ├── package.json
│   ├── server.js           Express server
│   └── data.json           ma'lumotlar fayli
├── .gitignore              node_modules ni GitHub'ga yuklamaydi
└── README.md
```

## Ishga tushirish

**1. Backend** (server o'z kompyuterda ishlaydi, `http://localhost:3000`):

```
cd backend
npm install
node server.js
```

Terminalda `Server ishga tushdi: http://localhost:3000` yozuvi chiqadi.

**2. Frontend:** `frontend/index.html` ni VS Code'dagi **Go Live** bilan oching (server ishlab turgan bo'lishi kerak).

`frontend/rasmlar` papkasiga 4-amaliy ishdagi `rasmlar` papkasidagi rasmlarni nusxalang.

## A qism: tashqi API

[REST Countries](https://restcountries.com) ochiq API'si ishlatilgan (kalit talab qilinmaydi). `api-sahifa.html` da davlat nomi kiritiladi, `js/tashqi-api.js` esa `async/await` va `fetch` bilan so'rov yuboradi:

- `response.ok` va 404 holati tekshiriladi
- so'rov ketayotganda "Yuklanmoqda..." yoziladi va tugma vaqtincha o'chiriladi
- `try/catch` bilan tarmoq xatosi va "davlat topilmadi" holatlari uchun tushunarli xabar chiqadi
- natija kartada chiqadi: nomi, poytaxti, aholisi, mintaqasi, maydoni va bayrog'i

## B qism: REST API endpointlari

Resurs: `xizmat`. Namuna: `{ "id": 1, "nomi": "Klassik soch olish", "kategoriya": "soch", "narx": 40000, "davomiylik": 30, "mavjud": true, "rasm": "rasmlar/sochOl.jpg", "teglar": ["klassik"] }`

| Metod | URL | Tavsif | Javob kodi |
|---|---|---|---|
| GET | `/api/xizmatlar` | Xizmatlar ro'yxati. `?q=matn` bilan nomi bo'yicha filtrlanadi | 200 |
| GET | `/api/xizmatlar/:id` | Bitta xizmat | 200, 404 (topilmadi) |
| POST | `/api/xizmatlar` | Yangi xizmat qo'shish | 201 (yaratildi), 400 (noto'g'ri ma'lumot) |
| PUT | `/api/xizmatlar/:id` | Xizmatni to'liq almashtirish | 200, 400, 404 |
| DELETE | `/api/xizmatlar/:id` | Xizmatni o'chirish | 200, 404 |

**POST va PUT da tekshiriladi:** `nomi` va `kategoriya` bo'sh bo'lmasligi, `narx` musbat son bo'lishi, `davomiylik` (berilsa) musbat son bo'lishi. Xato bo'lsa `{ "xato": "..." }` ko'rinishida xabar qaytadi.

Ma'lumotlar `data.json` fayliga yoziladi, shuning uchun server qayta ishga tushsa ham o'zgarishlar yo'qolmaydi.

### curl bilan tekshirish

```
curl http://localhost:3000/api/xizmatlar
curl "http://localhost:3000/api/xizmatlar?q=soch"
curl http://localhost:3000/api/xizmatlar/3
curl -X POST http://localhost:3000/api/xizmatlar -H "Content-Type: application/json" -d "{\"nomi\":\"Soch tuzatish\",\"kategoriya\":\"soch\",\"narx\":45000}"
curl -X DELETE http://localhost:3000/api/xizmatlar/11
```

## C qism: frontend o'z API'ga ulangan

`js/katalog.js`:

- ma'lumotni `fetch("http://localhost:3000/api/xizmatlar")` orqali oladi, qidiruv, filtr va saralash avvalgidek ishlaydi
- yangi xizmat qo'shish formasi `POST` yuboradi. Muvaffaqiyatda ro'yxat yangilanadi, 400 xatoda server xabari ko'rsatiladi
- har bir kartada "O'chirish" tugmasi bor: tasdiqlagandan keyin `DELETE` yuboriladi
- server ishlamasa yoki xato qaytarsa, sahifada tushunarli xabar chiqadi

## Ishlatilgan texnologiyalar

HTML, CSS, JavaScript (async/await, fetch, DOM), Node.js, Express, cors.
