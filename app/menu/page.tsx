import type { Metadata } from 'next'
import menuData from '@/data/menu-data.json'
import type { MenuItem } from '@/types/menu'
import MenuClient from '@/components/menu/MenuClient'
import ReservationBanner from '@/components/home/ReservationBanner'

export const metadata: Metadata = {
  title: 'Menu — Stage Restaurant & Café',
  description: 'Explore our complete menu — breakfast, pizza, pasta, burgers, Le Gourmet, desserts, coffee, juices, cocktails and more.',
}

export default function MenuPage() {
  const data = menuData as MenuItem[]
  const categories = Array.from(new Set(data.map((m) => m.cat)))

  return (
    <>
      <section className="menu-hero">
        <h1>OUR MENU</h1>
        <p>Over 200 dishes crafted with care — from Egyptian breakfast to Le Gourmet seafood, signature pizzas, fresh juices and handcrafted cocktails.</p>
      </section>

      <MenuClient data={data} categories={categories} />

      <ReservationBanner
        eyebrow="Reserve"
        title="Hungry? Save Your Table."
        cta="Reserve a Table →"
        href="/contact"
      />
    </>
  )
}
