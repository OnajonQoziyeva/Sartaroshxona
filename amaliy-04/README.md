# 4-amaliy ish: JavaScript bilan loyihani jonlantirish

**Talaba:** Qo'ziyeva Onajon
**Guruh:** 943-24

## Loyiha mavzusi

Kallavoy sartaroshxonasi veb-sayti. Bu semestr loyihamning davomi: 2-amaliy ishdagi saytga JavaScript qo'shildi.

## Qo'shilgan imkoniyatlar

- Xizmatlar ma'lumotlari massivi (10 ta obyekt, `js/data.js`)
- Statistika bloki: jami xizmatlar, o'rtacha narx, eng qimmat xizmat
- Xizmat kartalari JavaScript orqali yaratiladi (`createElement`)
- Nom bo'yicha qidiruv
- Kategoriya bo'yicha filtr
- Narx va nom bo'yicha saralash (qidiruv, filtr, saralash birgalikda ishlaydi)
- "Hech narsa topilmadi" xabari va ko'rsatilgan xizmatlar soni
- Modal oyna: "Batafsil" tugmasi, × / fon / Escape bilan yopiladi
- Event delegation (bitta tinglovchi ota konteynerda)
- Forma tekshiruvi: bo'sh maydon, email formati, telefon +998XXXXXXXXX, matn uzunligi, muvaffaqiyat xabari
- Tungi rejim (tanlov `localStorage` da saqlanadi)

## Massiv metodlari qayerda ishlatilgan

| Metod | Fayl | Qayerda |
|---|---|---|
| `map` | js/katalog.js | `nomlar` o'zgaruvchisi |
| `filter` | js/katalog.js | `mavjudlar` va `yangila()` funksiyasi |
| `reduce` | js/katalog.js | `jamiNarx` va `engKattaNarx` |
| `sort` | js/katalog.js | `narxBoyicha` va `yangila()` funksiyasi |
| `find` | js/katalog.js, js/ui.js | `engQimmat`, modal uchun xizmatni `id` bo'yicha topish |

## Ishga tushirish

`index.html` ni brauzerda oching (yoki Live Server orqali).