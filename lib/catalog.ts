export type Category = {
  slug: string
  name: { en: string; sv: string }
  image: string
}

export type Product = {
  id: string
  slug: string
  name: { en: string; sv: string }
  priceSek: number
  image: string
  category: string
  featured?: boolean
}

export type Testimonial = {
  id: string
  name: string
  location: string
  avatar: string
  rating: number
  quote: { en: string; sv: string }
}

export const categories: Category[] = [
  { slug: 'toys', name: { en: 'Toys', sv: 'Leksaker' }, image: '/images/categories/toys.png' },
  { slug: 'home-decor', name: { en: 'Home Decor', sv: 'Inredning' }, image: '/images/categories/home-decor.png' },
  { slug: 'organizers', name: { en: 'Organizers', sv: 'Förvaring' }, image: '/images/products/desk-organizer.png' },
  { slug: 'statues-figurines', name: { en: 'Statues & Figurines', sv: 'Statyer & Figurer' }, image: '/images/categories/statues.png' },
  { slug: 'prototype-parts', name: { en: 'Prototype Parts', sv: 'Prototypdelar' }, image: '/images/categories/prototype-parts.png' },
  { slug: 'drones', name: { en: 'Drones', sv: 'Drönare' }, image: '/images/categories/drones.png' },
  { slug: 'robots', name: { en: 'Robots', sv: 'Robotar' }, image: '/images/categories/robots.png' },
]

export const products: Product[] = [
  { id: 'p-nordic-dragon', slug: 'nordic-dragon', name: { en: 'Nordic Dragon', sv: 'Nordisk Drake' }, priceSek: 299, image: '/images/products/nordic-dragon.png', category: 'toys', featured: true },
  { id: 'p-castle-diorama', slug: 'castle-diorama', name: { en: 'Castle Diorama', sv: 'Slottsdiorama' }, priceSek: 449, image: '/images/products/castle-diorama.png', category: 'home-decor', featured: true },
  { id: 'p-viking-bust', slug: 'viking-bust', name: { en: 'Viking Bust', sv: 'Vikingabyst' }, priceSek: 349, image: '/images/products/viking-bust.png', category: 'statues-figurines', featured: true },
  { id: 'p-dala-horse', slug: 'dala-horse', name: { en: 'Dala Horse', sv: 'Dalahäst' }, priceSek: 249, image: '/images/products/dala-horse.png', category: 'home-decor', featured: true },
  { id: 'p-gear-clock', slug: 'gear-clock', name: { en: 'Gear Clock', sv: 'Kugghjulsklocka' }, priceSek: 399, image: '/images/products/gear-clock.png', category: 'home-decor', featured: true },
  { id: 'p-desk-organizer', slug: 'desk-organizer', name: { en: 'Desk Organizer', sv: 'Skrivbordsorganisatör' }, priceSek: 199, image: '/images/products/desk-organizer.png', category: 'organizers', featured: true },
]

export const featuredProducts = products.filter((p) => p.featured)

// Placeholder reviews for development only. Replace with verified customer reviews before launch.
export const testimonials: Testimonial[] = [
  { id: 't1', name: 'Anna Larsson', location: 'Stockholm', avatar: '/images/avatars/anna.png', rating: 5, quote: { en: 'Excellent quality and super fast delivery! My custom print was perfect.', sv: 'Utmärkt kvalitet och supersnabb leverans! Min specialutskrift blev perfekt.' } },
  { id: 't2', name: 'Erik Andersson', location: 'Göteborg', avatar: '/images/avatars/erik.png', rating: 4.5, quote: { en: 'Amazing designs and great support. Highly recommended!', sv: 'Fantastiska designer och bra support. Rekommenderas varmt!' } },
  { id: 't3', name: 'Maria Nilsson', location: 'Malmö', avatar: '/images/avatars/maria.png', rating: 5, quote: { en: "Top-notch service for our business. We'll definitely order again.", sv: 'Förstklassig service för vårt företag. Vi beställer definitivt igen.' } },
  { id: 't4', name: 'Johan Berg', location: 'Uppsala', avatar: '/images/avatars/erik.png', rating: 5, quote: { en: 'The prototype parts fit perfectly on the first try. Impressive precision.', sv: 'Prototypdelarna passade perfekt på första försöket. Imponerande precision.' } },
  { id: 't5', name: 'Sofia Lindqvist', location: 'Västerås', avatar: '/images/avatars/anna.png', rating: 5, quote: { en: 'Beautiful Dala horse, it is now the centrepiece of our living room.', sv: 'Vacker dalahäst, den är nu mittpunkten i vårt vardagsrum.' } },
]

export const EUR_PER_SEK = 0.087

export type Currency = 'SEK' | 'EUR'

export function formatPrice(priceSek: number, currency: Currency) {
  if (currency === 'EUR') {
    return new Intl.NumberFormat('sv-SE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(priceSek * EUR_PER_SEK)
  }
  return `${priceSek} SEK`
}
