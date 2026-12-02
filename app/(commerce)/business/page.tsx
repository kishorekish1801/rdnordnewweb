import Link from "next/link";
import { ArrowRight } from "lucide-react";
export const metadata = { title: "Business / Bulk Orders | RD NORDFAB" };
export default function Business() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-xs tracking-widest text-primary">
        RD NORDFAB / BUSINESS SERVICES
      </p>
      <h1 className="mt-3 font-serif text-5xl">Business / Bulk Orders</h1>
      <section id="b2b" className="my-8 border-y py-6">
        <h2 className="font-serif text-3xl">Prepare a batch enquiry</h2>
        <p className="mt-3">
          Include the design revision, quantity per component and intended
          application. For recurring work, include your expected batch sizes and
          schedule.
        </p>
      </section>
      <section id="partnerships">
        <h2 className="font-serif text-2xl">Discuss your project</h2>
        <p className="my-3">
          Start with an engineering brief for your business or product
          development team.
        </p>
        <Link
          className="inline-flex items-center gap-3 rounded-md bg-primary px-5 py-3 text-primary-foreground"
          href="/prototype#quote"
        >
          Prepare a prototype brief <ArrowRight size={16} />
        </Link>
      </section>
    </main>
  );
}
