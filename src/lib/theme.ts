import { cafe } from '../cafe/config'

const kebab = (k: string) => k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())

/** cafe.theme değerlerini CSS değişkenlerine yazar (styles.css'teki varsayılanların üstüne). */
export function applyTheme() {
  const root = document.documentElement
  for (const [k, v] of Object.entries(cafe.theme)) {
    if (k !== 'themeColor') root.style.setProperty(`--${kebab(k)}`, v)
  }
}
