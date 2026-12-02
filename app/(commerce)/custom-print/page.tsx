import { WorkshopIntro, Process } from '@/components/custom-print/workshop'
import { QuoteForm } from '@/components/custom-print/quote-form'
import { PrintGuide } from '@/components/custom-print/print-guide'
export const metadata = {
  title: 'Custom 3D Printing | RD NORDFAB',
  description:
    'Explore 3D printing materials and prepare a custom manufacturing quote request for your design.',
}
export default function CustomPrintPage() {
  return (
    <main lang="en" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <WorkshopIntro />
      <Process />
      <QuoteForm />
      <PrintGuide />
    </main>
  )
}
