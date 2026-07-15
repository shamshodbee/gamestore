# GameStore — nima o'zgardi

## 1. Savatcha (Cart) endi to'liq ishlaydi
- `lib/store.ts` — sayt uchun "ma'lumotlar bazasi" qatlami. Barcha savatcha,
  buyurtmalar va omad chambaragi holati brauzerning `localStorage`'ida
  saqlanadi — sahifa qayta yuklansa yoki brauzer yopilsa ham ma'lumotlar
  yo'qolmaydi (haqiqiy DB kabi ishlaydi).
- Header'dagi savatcha belgisi (avval "qo'ng'iroqcha" ishlamayotgan edi) endi
  bosilganda o'ng tomondan savatcha paneli (`CartDrawer.tsx`) ochiladi va
  haqiqiy mahsulotlar sonini ko'rsatadi.
- Har bir "Savatga qo'shish" tugmasi endi haqiqatan ham mahsulotni
  `lib/store.ts` orqali saqlaydi.

## 2. Buyurtma — o'yin nickname/ID so'raladi
- Savatchadan "Buyurtma berish" bosilganda `CheckoutModal.tsx` ochiladi va
  foydalanuvchidan o'yindagi **nickname** va **ID** so'raladi.
- Tasdiqlangandan so'ng buyurtma raqami bilan buyurtma yaratiladi va
  saqlanadi (`checkout()` funksiyasi, `lib/store.ts`).

## 3. Har bir o'yinda "o'zingiz xohlagan miqdor" bo'limi
- `components/CustomAmountCard.tsx` — mahsulotlar ro'yxati ostida yangi
  bo'lim. Foydalanuvchi istalgan miqdorni kiritadi, narx avtomatik
  hisoblanadi (`lib/customPricing.ts` — har bir o'yin uchun min/max va
  1 birlik narxi belgilangan) va "Savatga qo'shish" orqali savatga tushadi.

## 4. Omad chambarаgi — endi har bir o'yin uchun alohida va to'g'ri ishlaydi
- `lib/wheelData.ts` — PUBG, FC Mobile, CS2, Valorant, Mobile Legends uchun
  **mustaqil** yutuq qiymatlari (masalan CS2'da "Keys", Mobile Legends'da
  "Diamonds" va h.k.). O'yin almashtirilganda chambarakning qiymatlari ham
  avtomatik almashadi.
- **Strelka bilan yutuq mos kelmasligi tuzatildi**: eski kodda aylanish
  burchagi tasodifiy tanlanib, keyin "qaysi bo'limga tushdi" deb hisoblab
  chiqarilardi — shu yerda xatolik bo'lardi. Endi avval yutuq **tasodifiy
  (og'irlik asosida) tanlanadi**, so'ngra chambarak aynan o'sha bo'limga
  aniq tushadigan qilib aylantiriladi. Ya'ni strelka qayerga tushsa, aynan
  o'sha yutuq chiqadi — kafolatlangan.
- **Faqat xariddan keyin ishlaydi**: chambarak endi faqat foydalanuvchi shu
  o'yindan kamida bitta xarid (checkout) qilgandan so'ng ochiladi. Har bir
  yakunlangan buyurtma shu o'yin uchun +1 aylanish huquqi beradi
  (`consumeSpin`, `purchaseCount`, `wheelSpins` — `lib/store.ts`).
- Yutilgan qiymat avtomatik ravishda **savatchaga qo'shiladi** (narxi $0,
  chunki bu sovg'a) va keyingi buyurtma bilan birga yetkazib berish uchun
  nickname/ID so'raladi.

## 5. 3 til: O'zbekcha / Русский / English
- `lib/i18n.tsx` — to'liq tarjima lug'ati va `LanguageProvider`.
- Header'dagi 🌐 tugmasi orqali til istalgan vaqtda almashtiriladi, tanlov
  `localStorage`'da saqlanadi.
- Barcha matnlar (sarlavhalar, tugmalar, savatcha, checkout, chambarak,
  so'nggi xaridlar) uchta tilga tarjima qilingan.

## Ma'lumotlar bazasi haqida muhim eslatma
Bu muhitda men sizga real serverga ulanadigan tashqi ma'lumotlar bazasi
(masalan Postgres/Supabase) ulay olmayman, chunki bu hisob ma'lumotlari va
tashqi tarmoqqa ulanishni talab qiladi. Shu sababli men **brauzer ichida
haqiqatan ham saqlanadigan** (`localStorage`) DB qatlamini yozdim — bu
sahifани yangilaganda ham, brauzerni yopib qayta ochganda ham savatcha,
buyurtmalar va chambarak holatini yo'qotmaydi.

Agar kelajakda **haqiqiy server bazasi** (masalan buyurtmalarni admin panelda
ko'rish, boshqa qurilmalardan ham kirish) kerak bo'lsa — `lib/store.ts`
fayli aynan shu maqsadda tuzilgan: har bir funksiya (`addToCart`,
`checkout`, `consumeSpin` va h.k.) ichini `fetch('/api/...')` chaqiruviga
almashtirish kifoya, qolgan barcha komponentlar o'zgarishsiz ishlayveradi.
Buni Supabase, Firebase yoki o'z backendingiz bilan ulab berishga tayyorman.

## Ishga tushirish
```bash
pnpm install
pnpm dev
```
