import Image from 'next/image'
import { Check, Plus } from 'lucide-react'
import { Eyebrow, QuoteLink } from './workshop'
const materials = [
  [
    'PLA',
    'Great for decorative objects and prototypes.',
    'Display models · Planters',
    'products/decorative-planter',
  ],
  [
    'PETG',
    'A durable option for functional products.',
    'Housings · Organisers',
    'products/desk-organizer',
  ],
  [
    'ABS',
    'An option for more demanding engineering applications.',
    'Enclosures · Test fittings',
    'categories/prototype-parts',
  ],
  [
    'TPU',
    'A flexible material for specialised components.',
    'Grips · Protective sleeves',
    'products/cable-organizer',
  ],
  [
    'Resin',
    'Fine detail and a smooth surface finish.',
    'Figurines · Display pieces',
    'products/viking-bust',
  ],
]
const categories = [
  ['Functional Mechanical Parts', 'custom-print-workshop'],
  ['Engineering Prototypes', 'categories/prototype-parts'],
  ['Replacement Components', 'products/gear-clock'],
  ['Home & Lifestyle Products', 'categories/home-decor'],
  ['Custom Figurines', 'products/collectible-figurines'],
  ['Robotics Components', 'categories/robots'],
  ['Drone Components', 'categories/drones'],
  ['Business & Bulk Manufacturing', 'printer'],
]
const faqs = [
  [
    'Which file formats can I upload?',
    'Select STL, OBJ, STEP or 3MF models, or PNG, JPG, JPEG and PDF references. Files stay in your browser in this preview.',
  ],
  [
    'Can I upload multiple files?',
    'Yes. Browse or drop several files together, then replace or remove individual files before submission.',
  ],
  [
    'Can I request a custom colour?',
    'Choose Custom Colour and enter a colour name or reference. The team will confirm availability when quoting.',
  ],
  [
    'Which material should I choose?',
    'Describe how the part will be used, including its environment and finish. Select the material-help option if you would like guidance.',
  ],
  [
    'Can you manufacture functional engineering parts?',
    'Submit the geometry, dimensions and operating requirements. Suitability depends on the design, material and intended use.',
  ],
  [
    'Do you accept bulk orders?',
    'Yes. Enter your required quantity and any batch or repeat-production requirements.',
  ],
  [
    'How long does production take?',
    'Timing depends on geometry, material, quantity and capacity. A schedule is confirmed with the quotation.',
  ],
  [
    'Do you deliver outside Sweden?',
    'European destinations can be requested. Delivery availability and costs are confirmed when your project is reviewed.',
  ],
  [
    'How will I receive my quotation?',
    'Once online submission is available, the team will review the saved request and contact you at the email provided. Local drafts do not trigger an email.',
  ],
]
export function PrintGuide() {
  return (
    <>
      <section id="materials" className="scroll-mt-24 py-14">
        <Eyebrow>Material library</Eyebrow>
        <h2 className="mt-2 font-serif text-4xl">Explore materials</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Start with how your part will be used. We’ll review the final material
          with you.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {materials.map(([name, desc, use, img]) => (
            <article
              key={name}
              className="overflow-hidden rounded-xl border bg-card"
            >
              <Photo img={img} />
              <div className="p-4">
                <h3 className="font-serif text-2xl">{name}</h3>
                <p className="my-2 text-sm text-muted-foreground">{desc}</p>
                <p className="text-xs font-medium text-primary">{use}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section>
        <Eyebrow>Applications</Eyebrow>
        <h2 className="mt-2 font-serif text-4xl">What can we print?</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map(([name, img]) => (
            <article
              key={name}
              className="overflow-hidden rounded-xl border bg-card"
            >
              <Photo img={img} />
              <h3 className="p-4 font-serif text-lg leading-tight">{name}</h3>
            </article>
          ))}
        </div>
      </section>
      <section className="my-14 grid gap-6 rounded-xl border bg-accent p-6 md:grid-cols-[1fr_2fr] md:p-9">
        <div>
          <Eyebrow>Our approach</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl">Why RD NORDFAB?</h2>
        </div>
        <ul className="grid gap-4 text-sm sm:grid-cols-2">
          {[
            'Custom Manufacturing Solutions',
            'Multiple Material Options',
            'Engineering-Focused Approach',
            'Quality-Oriented Production',
            'Support for Individuals and Businesses',
            'Delivery Across Supported European Destinations',
          ].map((s) => (
            <li key={s} className="flex items-start gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-primary" />
              {s}
            </li>
          ))}
        </ul>
      </section>
      <section className="grid gap-6 md:grid-cols-[1fr_2fr]">
        <div>
          <Eyebrow>Project support</Eyebrow>
          <h2 className="mt-3 font-serif text-4xl">
            Frequently asked
            <br />
            questions
          </h2>
        </div>
        <div>
          {faqs.map(([q, a]) => (
            <details key={q} name="print-faq" className="group border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium">
                {q}
                <Plus
                  size={17}
                  className="shrink-0 transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {a}
              </p>
            </details>
          ))}
        </div>
      </section>
      <section className="mt-14 rounded-2xl bg-brand-deep p-8 text-center text-brand-deep-foreground sm:p-12">
        <h2 className="font-serif text-4xl">
          Have an Idea? Let&apos;s Make It Real.
        </h2>
        <p className="mx-auto my-5 max-w-xl text-sm">
          Share your design with RD NORDFAB and take the first step towards
          creating something extraordinary.
        </p>
        <QuoteLink>Request Your Custom Quote</QuoteLink>
      </section>
    </>
  )
}
function Photo({ img }: { img: string }) {
  return (
    <div className="relative aspect-[1.6] bg-secondary">
      <Image
        src={'/images/' + img + '.png'}
        fill
        sizes="(min-width:1024px) 250px,50vw"
        alt=""
        className="object-cover"
      />
    </div>
  )
}
