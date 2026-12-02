import { AnnouncementBar } from '@/components/site/announcement-bar'
import { SiteHeader } from '@/components/site/site-header'
import { Hero } from '@/components/home/hero'
import { CategoryGrid } from '@/components/home/category-grid'
import { CustomPrintBanner } from '@/components/home/custom-print-banner'
import { FeaturedProducts } from '@/components/home/featured-products'
import { WhyChoose } from '@/components/home/why-choose'
import { RoboticsBanner } from '@/components/home/robotics-banner'
import { Testimonials } from '@/components/home/testimonials'
import { Newsletter } from '@/components/site/newsletter'
import { SiteFooter } from '@/components/site/site-footer'

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <CategoryGrid />
        <CustomPrintBanner />
        <FeaturedProducts />
        <WhyChoose />
        <RoboticsBanner />
        <Testimonials />
      </main>
      <Newsletter />
      <SiteFooter />
    </>
  )
}
