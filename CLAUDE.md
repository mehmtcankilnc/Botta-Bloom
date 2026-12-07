# Kafe sitesi şablonu

Bu proje bir kafe için kaydırmayla canlanan bir web sitesi şablonudur (React 19 + Vite + TypeScript + Firebase + GSAP). Botta Bloom ilk örnektir. Yeni bir kafe, `src/cafe/` klasöründeki dosyaların değişmesiyle üretilir; çekirdek kod değişmez.

## Neyi nerede değiştiriyorsun

Kafeye özel her şey `src/cafe/` altında ve `public/` içindedir:

| Dosya | Ne için |
| --- | --- |
| `src/cafe/config.ts` | Kafeyi tanımlayan TEK dosya: ad, adres, saat, renkler (`theme`), SEO metinleri, sadakat ayarı, ana sayfa sahneleri (`scenes`) |
| `src/cafe/menu.ts` | Örnek menü (kategoriler ve ürünler) |
| `src/scenes/*.tsx` | Animasyonlu sahneler. Kafeye özel yeni sahne buraya eklenir |
| `public/` | `favicon.svg`, `icon-*.png`, `apple-touch-icon.png`, `og-image.png` |
| `public/fonts/` + `index.html` | Siteden sunulan yazı tipleri (şimdilik Fraunces ve Figtree) |
| `.env`, `.firebaserc` | Firebase projesi ve Cloudinary. Kafe başına ayrı proje |

`index.html`, `manifest.webmanifest`, `sitemap.xml`, `robots.txt` ve JSON-LD, `vite.config.ts` içindeki `cafe-seo` eklentisi tarafından `config.ts`'ten üretilir. `index.html` içinde `%NAME%`, `%SEO_TITLE%` gibi yer tutucular vardır, elle doldurma.

## Dokunma

Şunlar her kafede aynıdır, bir kafe için değiştirmek gerekirse önce nedenini yaz:
`src/context/`, `src/pages/admin/`, `src/pages/RewardsPage.tsx`, `src/lib/firebase.ts`, `firestore.rules`, `src/components/Layout.tsx`.

## Yeni sahne ekleme

1. `src/scenes/YeniSahne.tsx` oluştur. `useScene(ref, (root, tl) => …)` ile kaydırmaya bağla (bkz. `HeroScene.tsx`).
2. `src/cafe/config.ts` içinde `SceneConfig` türüne `{ type: 'yeni', … }` ekle.
3. `src/pages/Home.tsx` içindeki `renderScene` switch'ine bir durum ekle.
4. Renkleri sabit yazma, `var(--peony)`, `var(--espresso)` gibi tema değişkenlerini kullan. Sahneler SVG ile çizilir, dış görsel gerekmez.
5. `prefers-reduced-motion` için `useScene` zaten animasyonu kapatır; sahne son halinde de düzgün görünmeli.

## Kurallar

- Her değişiklikten sonra `npx tsc --noEmit` ve `npm run build` temiz geçmeli.
- Sahneleri masaüstü (1280×800), tablet (820×1180) ve mobil (390×780) ekran görüntüsüyle kontrol et. Mobilde alt gezinme çubuğu 60 px yer kaplar.
- Başkasının markasıyla üretilen siteler `noindex` olmalı ve onay alınmadan yayınlanmamalı.
- Instagram'dan kazıma ve otomatik mesaj gönderimi yapma. Mesaj taslağı hazırlanır, gönderimi insan yapar.
- API anahtarlarını ve `.env` içeriğini asla çıktıya veya commit'e yazma.

## Komutlar

```
npm install
npm run dev
npm run build
npx firebase-tools deploy --only hosting,firestore:rules
```
