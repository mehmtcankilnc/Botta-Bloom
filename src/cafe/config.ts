/**
 * Bir kafeyi tanımlayan TEK dosya. Yeni kafe için değişen her şey buradan gelir.
 * Hem tarayıcı kodu hem vite.config.ts (SEO, manifest, sitemap) bu dosyayı okur;
 * bu yüzden yalnızca saf veri içerir, tarayıcıya özel bir şey import etmez.
 */

export interface SceneBurger {
  type: 'burger'
  /** Menüde bu isimle aranan ürünün fiyatı sahnede gösterilir */
  productName: string
  priceLabel: string
  title: string
  text: string
  ctaLabel: string
  ingredients: { name: string; color: string }[]
}
export interface SceneDrinks {
  type: 'drinks'
  title: string
  ctaLabel: string
  /** Menüde adıyla aranır; bulunamazsa note kullanılır */
  plan: { match: string; note: string }[]
}
export interface SceneHero {
  type: 'hero'
}
export type SceneConfig = SceneHero | SceneBurger | SceneDrinks

export interface PageSeo {
  title: string
  description: string
}

export interface CafeConfig {
  /** Dosya ve proje adlarında kullanılan kısa kimlik: küçük harf, tire */
  id: string
  name: string
  tagline: string
  place: { street: string; city: string; country: string }
  contact: {
    phone: string
    address: string
    hours: string
    /** JSON-LD ve açık/kapalı hesabı için, 24 saat biçimi */
    opens: string
    closes: string
    instagram: string
    orderUrl: string
    mapUrl: string
  }
  loyalty: { stampGoal: number; rewardText: string }
  hero: { title: string; text: string; image: string }
  seo: {
    home: PageSeo
    menu: PageSeo
    events: PageSeo
    ogTitle: string
    ogDescription: string
    ogImageAlt: string
    shortDescription: string
    cuisine: string[]
  }
  theme: {
    /** Sayfa zemini */
    petal: string
    paper: string
    /** Koyu ana renk: metin, koyu bölümler */
    espresso: string
    muted: string
    /** Vurgu rengi (düğmeler) ve açık tonu */
    peony: string
    peonyDark: string
    peonySoft: string
    /** İkincil renk */
    sage: string
    sageSoft: string
    line: string
    /** Tarayıcı çubuğu rengi */
    themeColor: string
  }
  /** Ana sayfada sırayla gösterilecek sahneler. 'hero' ilk sırada olmalı. */
  scenes: SceneConfig[]
}

export const cafe: CafeConfig = {
  id: 'botta-bloom',
  name: 'Botta Bloom',
  tagline: 'Kahve, mutfak ve çiçek',
  place: { street: 'Cemalpaşa Mah.', city: 'Adana', country: 'TR' },
  contact: {
    phone: '',
    address: 'Cemalpaşa Mah., Adana',
    hours: 'Her gün 09:00 – 23:00',
    opens: '09:00',
    closes: '23:00',
    instagram: 'https://www.instagram.com/bottabloom/',
    orderUrl: 'https://tgoyemek.com/restoranlar/129183',
    mapUrl: '',
  },
  loyalty: { stampGoal: 8, rewardText: 'Bir kahve bizden' },
  hero: {
    title: 'Çiçeklerin arasında bir kahve molası',
    text: "Adana Cemalpaşa'da; taze demlenen kahveler, el yapımı ekmeklerle hazırlanan tabaklar ve çiçeklerle dolu bir masa.",
    image: 'https://cdn.tgoapps.com/orangeprod150/de1226d2-3e87-4de7-8367-79261a785225.jpeg',
  },
  seo: {
    home: {
      title: "Botta Bloom | Adana Cemalpaşa'da kahve, mutfak ve çiçek",
      description:
        "Botta Bloom, Adana Cemalpaşa'da kahve, el yapımı mutfak ve çiçeklerin bir arada olduğu butik kafe. Menüyü inceleyin, etkinlikleri görün, damga kartıyla kahve kazanın.",
    },
    menu: {
      title: 'Menü',
      description:
        "Botta Bloom menüsü: taze demlenen kahveler, soğuk içecekler, el yapımı mini burger ve tatlılar. Adana Cemalpaşa'da.",
    },
    events: {
      title: 'Etkinlikler',
      description:
        "Botta Bloom'da yaklaşan etkinlikler, atölyeler ve buluşmalar. Adana Cemalpaşa'da çiçekler ve kahve eşliğinde.",
    },
    ogTitle: 'Botta Bloom | Kahve, mutfak ve çiçek',
    ogDescription: "Adana Cemalpaşa'da çiçeklerin arasında bir kahve molası. Menü, etkinlikler ve damga kartı.",
    ogImageAlt: 'Botta Bloom: çiçekli bir kahve fincanı',
    shortDescription: "Adana Cemalpaşa'da kahve, mutfak ve çiçek bir arada.",
    cuisine: ['Kahve', 'Burger', 'Tatlı'],
  },
  theme: {
    petal: '#f4eff3',
    paper: '#fbf9fb',
    espresso: '#2a1b17',
    muted: '#6a5a5f',
    peony: '#b8245f',
    peonyDark: '#961c4d',
    peonySoft: '#f4d9e4',
    sage: '#4f6647',
    sageSoft: '#dde6d5',
    line: '#e1d6dd',
    themeColor: '#2A1B17',
  },
  scenes: [
    { type: 'hero' },
    {
      type: 'burger',
      productName: "Etli Mini Burger 5'li",
      priceLabel: "5'li",
      title: 'Ekmeği de sosu da mutfakta',
      text: "Mini burger'in her katı Botta mutfağında hazırlanıyor. Kaydırın, katlara bakın.",
      ctaLabel: 'Burgerleri gör',
      ingredients: [
        { name: 'El yapımı mini ekmek', color: '#C98B4A' },
        { name: 'Botta özel sos', color: '#E8A27C' },
        { name: 'Göbek marul', color: '#7C9A66' },
        { name: 'Domates', color: '#C93A4A' },
        { name: 'Cheddar', color: '#E9A23B' },
        { name: 'El yapımı köfte, 150 gr', color: '#5A3326' },
      ],
    },
    {
      type: 'drinks',
      title: 'Soğuk kahvelerin yanına bir çiçek',
      ctaLabel: 'Tüm içecekler',
      plan: [
        { match: 'Cold Brew', note: '18 saatte demlenir, portakal ve çubuk tarçınla servis edilir.' },
        { match: 'Ice Latte', note: 'Espresso, süt ve bol buz.' },
        { match: 'Ice Matcha Latte', note: 'Matcha ve soğuk süt.' },
        { match: 'Ice Mocha', note: 'Espresso, çikolata ve süt.' },
        { match: 'Ice Chai Latte', note: 'Tarçınla servis edilir.' },
      ],
    },
  ],
}
