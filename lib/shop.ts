import { categories, products } from './catalog'
import { shopText } from './shop-language'
export const categoryName = (slug: string) =>
  slug === 'toys'
    ? 'Toys & Collectibles'
    : (categories.find((c) => c.slug === slug)?.name.en ?? slug)
export const groups = {
  category: categories.map((c) => c.slug),
  material: ['PLA', 'PETG', 'ABS', 'TPU', 'Resin', 'Other'],
  colour: ['Black', 'White', 'Green', 'Red', 'Blue', 'Yellow', 'Multicolour'],
  availability: ['In Stock', 'Made to Order'],
  type: ['Decorative', 'Functional', 'Engineering', 'Collectible'],
}
export type Group = keyof typeof groups
export const labels: Record<Group, string> = {
  category: 'Category',
  material: 'Material',
  colour: 'Colour',
  availability: 'Availability',
  type: 'Product Type',
}
export type Filters = Record<Group, string[]> & { min: number; max: number }
export const initialFilters: Filters = {
  category: [],
  material: [],
  colour: [],
  availability: [],
  type: [],
  min: 0,
  max: 500,
}
export const groupKeys = Object.keys(groups) as Group[]
type Specs = {
  description: { en: string; sv: string }
  material: string
  colour: string
  availability: string
  type: string
  introduced: number
  originalPrice?: number
  sold?: number
  verifiedRating?: number
  badge?: string
}
const specs: Record<string, Specs> = {
  'nordic-dragon': {
    description: {
      en: 'A creature of Nordic legend, captured in sculptural form. Spread wings and intricate knotwork give this dragon a striking silhouette.',
      sv: 'En drake ur nordiska sagor i skulptural form. Utbredda vingar och detaljrikt flätmönster ger figuren en tydlig silhuett.',
    },
    material: 'PLA',
    colour: 'Green',
    availability: 'Made to Order',
    type: 'Collectible',
    introduced: 6,
    badge: 'New',
  },
  'castle-diorama': {
    description: {
      en: 'A miniature castle scene in multicolour resin, made for a shelf or a growing collection of imagined worlds.',
      sv: 'En slottsmiljö i miniatyr i flerfärgat resin, för hyllan eller samlingen av fantasivärldar.',
    },
    material: 'Resin',
    colour: 'Multicolour',
    availability: 'Made to Order',
    type: 'Collectible',
    introduced: 2,
  },
  'viking-bust': {
    description: {
      en: 'A decorative portrait inspired by the Viking age. This black resin bust brings a sculptural focal point to a desk or shelf.',
      sv: 'Ett dekorativt porträtt inspirerat av vikingatiden. Den svarta resinbysten blir ett blickfång på skrivbordet eller hyllan.',
    },
    material: 'Resin',
    colour: 'Black',
    availability: 'Made to Order',
    type: 'Decorative',
    introduced: 5,
    badge: 'New',
  },
  'dala-horse': {
    description: {
      en: 'A colourful interpretation of the Swedish Dala horse. Its familiar silhouette brings a touch of folk tradition to your home.',
      sv: 'En färgglad tolkning av den svenska dalahästen. Den välbekanta silhuetten ger hemmet en känsla av folktradition.',
    },
    material: 'PLA',
    colour: 'Multicolour',
    availability: 'In Stock',
    type: 'Decorative',
    introduced: 4,
  },
  'gear-clock': {
    description: {
      en: 'A clock with a mechanical design language. A black PETG form places the gear motif at the centre of the piece.',
      sv: 'En klocka med mekaniskt formspråk. Den svarta PETG-formen sätter kugghjulsmotivet i centrum.',
    },
    material: 'PETG',
    colour: 'Black',
    availability: 'Made to Order',
    type: 'Functional',
    introduced: 1,
  },
  'desk-organizer': {
    description: {
      en: 'Give everyday desk essentials a place of their own. A white PLA organiser keeps the focus on a simple, uncluttered workspace.',
      sv: 'Ge skrivbordstillbehören en egen plats. En vit skrivbordsorganisatör i PLA för en enkel och ordnad arbetsyta.',
    },
    material: 'PLA',
    colour: 'White',
    availability: 'In Stock',
    type: 'Functional',
    introduced: 3,
  },
}
export const catalog = products.map((p) => ({ ...p, ...specs[p.slug] }))
export type Item = (typeof catalog)[number]
export const sorts = [
  'Featured',
  'Newest',
  'Price: Low to High',
  'Price: High to Low',
  'Best Selling',
  'Highest Rated',
]
export function unavailableRanking(sort: string) {
  if (sort === 'Best Selling' && !catalog.some((p) => p.sold !== undefined))
    return 'No sales data'
  if (
    sort === 'Highest Rated' &&
    !catalog.some((p) => p.verifiedRating !== undefined)
  )
    return 'No ratings'
  return null
}
export function matching(f: Filters, query: string, sort: string) {
  return catalog
    .filter(
      (p) =>
        p.priceSek >= f.min &&
        p.priceSek <= f.max &&
        groupKeys.every((k) => !f[k].length || f[k].includes(p[k])) &&
        [
          p.name.en,
          p.name.sv,
          categoryName(p.category),
          p.material,
          p.colour,
          p.availability,
          p.type,
        ]
          .flatMap((term) => [term, shopText('sv', term)])
          .join(' ')
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === sorts[1]
        ? b.introduced - a.introduced
        : sort === sorts[2]
          ? a.priceSek - b.priceSek
          : sort === sorts[3]
            ? b.priceSek - a.priceSek
            : sort === sorts[4]
              ? (b.sold ?? 0) - (a.sold ?? 0)
              : sort === sorts[5]
                ? (b.verifiedRating ?? 0) - (a.verifiedRating ?? 0)
                : 0,
    )
}
