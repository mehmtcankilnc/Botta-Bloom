import type { Campaign, CafeEvent, SiteSettings } from './types'
import { cafe } from '../cafe/config'

export { seedMenu } from '../cafe/menu'

/** Firebase'te kayıtlı ayar yokken (veya demo modunda) kullanılan başlangıç değerleri. */
export const defaultSettings: SiteSettings = {
  name: cafe.name,
  tagline: cafe.tagline,
  heroTitle: cafe.hero.title,
  heroText: cafe.hero.text,
  heroImage: cafe.hero.image,
  phone: cafe.contact.phone,
  address: cafe.contact.address,
  hours: cafe.contact.hours,
  instagram: cafe.contact.instagram,
  orderUrl: cafe.contact.orderUrl,
  mapUrl: cafe.contact.mapUrl,
  stampGoal: cafe.loyalty.stampGoal,
  rewardText: cafe.loyalty.rewardText,
}

export const seedCampaigns: Campaign[] = [
  {
    id: 'demo1',
    title: 'Hoş geldin kuponu',
    description: 'İlk ziyaretinizde kahvelerde geçerli.',
    discountText: '%15 indirim',
    active: true,
    endsAt: '',
  },
]

export const seedEvents: CafeEvent[] = []
