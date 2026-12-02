import Image from "next/image";
import { Plus, FileBox, Files } from "lucide-react";
const services = [
  [
    "Functional Prototypes",
    "Test product designs and evaluate their functionality.",
    "Tell us which interfaces, movements or assembly steps you want to test.",
  ],
  [
    "Mechanical Components",
    "Custom gears, brackets, housings, enclosures and mechanical parts.",
    "Include mating dimensions and drawings of the surrounding assembly.",
  ],
  [
    "Replacement Parts",
    "Custom-manufactured replacement components based on supplied designs.",
    "Provide the original geometry, measurements and intended use for review.",
  ],
  [
    "Product Development",
    "Turn early-stage concepts into physical prototypes.",
    "Share the current revision and the question you want the next iteration to answer.",
  ],
  [
    "Robotics Components",
    "Custom brackets, mounts, housings and mechanical assemblies.",
    "Identify mounting points, cable routes and clearance around moving parts.",
  ],
  [
    "Small-Batch Production",
    "Manufacture multiple units for testing and limited production.",
    "Specify the number of units per revision and whether repeat batches are needed.",
  ],
];
const steps = [
  [
    "Share Your Design",
    "Send the model, drawings and a short description of its purpose.",
  ],
  [
    "Engineering Review",
    "We review the geometry, dimensions and intended use before production.",
  ],
  [
    "Material Selection",
    "Discuss suitable materials and trade-offs for your design.",
  ],
  [
    "Prototype Manufacturing",
    "Production follows agreement on the brief and quotation.",
  ],
  [
    "Review and Delivery",
    "Review the completed part and confirm delivery arrangements.",
  ],
];
export const materials = [
  ["PLA", "Concept models and visual prototypes."],
  ["PETG", "Functional prototypes and general-purpose parts."],
  ["ABS", "Applications requiring suitable thermal and mechanical properties."],
  ["TPU", "Flexible components."],
  ["Resin", "Detailed prototypes and precision visual models."],
];
export function Heading({ tag, title }: { tag: string; title: string }) {
  return (
    <>
      <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.2em] text-primary">
        <span className="h-px w-7 bg-primary" />
        {tag}
      </p>
      <h2 className="mt-3 mb-7 font-serif text-4xl tracking-tight sm:text-5xl">
        {title}
      </h2>
    </>
  );
}
export function Capabilities() {
  return (
    <section id="working" className="scroll-mt-24 py-14 sm:py-20">
      <Heading tag="01 / Studio capabilities" title="What We Offer" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(([name, desc, more], i) => (
          <article
            key={name}
            className="overflow-hidden rounded-lg border bg-card"
          >
            <div className="relative aspect-[1.85] overflow-hidden">
              <Image
                src={`/images/prototype-study-${i}.webp`}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="object-cover"
                alt={name + " example"}
              />
              <span className="absolute top-3 left-3 bg-background/95 px-2 py-1 font-mono text-[10px] tracking-widest">
                FIG. 0{i + 1}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-serif text-2xl">{name}</h3>
              <p className="my-2 text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
              <details className="group">
                <summary
                  aria-label={"Learn more about " + name}
                  className="inline-flex cursor-pointer items-center gap-2 py-1 text-xs font-semibold text-primary"
                >
                  Learn More <Plus size={13} className="group-open:rotate-45" />
                </summary>
                <p className="mt-2 text-sm">{more}</p>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Guide() {
  return (
    <>
      <section id="process" className="scroll-mt-24 border-y py-14">
        <Heading tag="02 / Workflow" title="Our Prototyping Process" />
        <ol className="grid gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {steps.map(([s, d], i) => (
            <li key={s} className="border-t border-primary/30 pt-3">
              <span className="font-mono text-xs text-primary">
                STEP 0{i + 1}
              </span>
              <h3 className="my-2 font-serif text-xl">{s}</h3>
              <p className="text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </section>
      <section id="engineering" className="scroll-mt-24 py-14">
        <Heading tag="03 / Material library" title="Engineering Materials" />
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {materials.map(([s, d]) => (
            <article key={s} className="rounded-lg border bg-card p-5">
              <h3 className="font-serif text-3xl text-primary">{s}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Material suitability depends on the actual application and design.
        </p>
      </section>
      <section className="rounded-xl border bg-secondary/60 p-6 sm:p-9">
        <Heading tag="Design handoff" title="Supported File Formats" />
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            ["3D MODEL / CAD", "STL · OBJ · STEP · 3MF"],
            ["REFERENCE FILES", "PNG · JPG · JPEG · PDF"],
          ].map(([s, d], i) => (
            <div key={s} className="flex items-center gap-4">
              {i ? <Files /> : <FileBox />}
              <div>
                <h3 className="text-xs tracking-widest">{s}</h3>
                <p className="mt-1 font-mono">{d}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm">
          Engineering drawings and reference images can be submitted alongside
          your 3D files.
        </p>
      </section>
    </>
  );
}
export function Industries() {
  return (
    <section className="my-16 grid overflow-hidden rounded-xl border bg-card md:grid-cols-2">
      <div className="relative min-h-56">
        <Image
          src="/images/custom-print-workshop.png"
          fill
          sizes="(min-width:768px) 50vw,100vw"
          alt="Design and additive manufacturing workspace"
          className="object-cover"
        />
      </div>
      <div className="p-8">
        <Heading tag="04 / Applications" title="Industries We Support" />
        <ul className="flex flex-wrap gap-2">
          {[
            "Mechanical Engineering",
            "Robotics",
            "Automotive Development",
            "Product Design",
            "Industrial Equipment",
            "Education and Research",
            "Startups and Innovation",
          ].map((s) => (
            <li key={s} className="rounded-md border px-3 py-2 text-sm">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export function Questions() {
  return (
    <section className="mx-auto max-w-3xl py-9">
      <Heading tag="Studio notes" title="Frequently Asked Questions" />
      {[
        [
          "What is a functional prototype?",
          "A physical test part used to check how a design fits, moves or assembles before a later revision.",
        ],
        [
          "Which CAD formats do you accept?",
          "STL, OBJ, STEP and 3MF. Add drawings where dimensions or critical features need explanation.",
        ],
        [
          "Can I submit STEP files?",
          "Yes. Include your STEP file and identify the revision you want reviewed.",
        ],
        [
          "Can you manufacture replacement parts?",
          "Replacement components can be considered from supplied designs. Suitability is reviewed for each application.",
        ],
        [
          "Which materials are available?",
          "PLA, PETG, ABS, TPU and resin are options to discuss during the design review.",
        ],
        [
          "Do you support small-batch production?",
          "Yes. Include your desired quantity and any variations between parts.",
        ],
        [
          "How do I receive a quotation?",
          "Prepare your brief below with your contact details and design requirements. The form currently creates a local brief; it does not send a request. A quotation requires a separate review with RD NORDFAB.",
        ],
        [
          "Can businesses request recurring production?",
          "Yes. Include the expected batch size, design revision and anticipated repeat schedule in your business enquiry.",
        ],
      ].map(([q, a]) => (
        <details key={q} className="group border-t">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 font-medium">
            {q}
            <Plus size={16} className="shrink-0 group-open:rotate-45" />
          </summary>
          <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
            {a}
          </p>
        </details>
      ))}
    </section>
  );
}
