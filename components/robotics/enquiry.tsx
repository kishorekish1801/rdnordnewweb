"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { DesignFiles } from "@/components/custom-print/design-files";
import { Button } from "@/components/ui/button";
import { type RoboticsProduct } from "@/lib/robotics";
import { useRoboticsCopy } from "./use-robotics-copy";

const input =
  "mt-1 block w-full rounded-md border bg-background p-2.5 font-normal";
type Intent = "quote" | "enquiry";
type FieldKey = "name" | "company" | "email" | "phone" | "quantity";

const textFields: {
  key: FieldKey;
  type: string;
  required: boolean;
  autoComplete?: string;
}[] = [
  { key: "name", type: "text", required: true, autoComplete: "name" },
  {
    key: "company",
    type: "text",
    required: false,
    autoComplete: "organization",
  },
  { key: "email", type: "email", required: true, autoComplete: "email" },
  { key: "phone", type: "tel", required: false, autoComplete: "tel" },
  { key: "quantity", type: "number", required: true },
];

const projectTypeFor = (p?: RoboticsProduct) =>
  !p
    ? ""
    : p.group === "arms"
      ? "0"
      : p.group === "platforms"
        ? "1"
        : p.group === "drones"
          ? "2"
          : "3";

export function Enquiry({
  product,
  intent,
}: {
  product?: RoboticsProduct;
  intent?: Intent;
}) {
  const { c, locale, fileText } = useRoboticsCopy();
  const e = c.enquiry;
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [brief, setBrief] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const values = new FormData(event.currentTarget);
    for (const key of ["name", "description"] as const) {
      if (!String(values.get(key) ?? "").trim()) {
        setError(e.required(e.fields[key]));
        return;
      }
    }
    setError("");
    const typeIndex = Number(values.get("type"));
    const lines = [
      e.briefTitle,
      product
        ? `${e.productLabel}: ${product.name[locale]} (${intent ? e.intents[intent] : ""})`
        : "",
      ...textFields.map(
        (f) => `${e.fields[f.key]}: ${values.get(f.key) ?? ""}`,
      ),
      `${e.fields.type}: ${e.projectTypes[typeIndex] ?? ""}`,
      `${e.fields.description}: ${values.get("description") ?? ""}`,
      `${e.fields.requirements}: ${values.get("requirements") ?? ""}`,
      e.briefFiles,
      ...files.map((f) => f.name),
    ];
    setBrief(lines.filter(Boolean).join("\n"));
  }

  return (
    <section
      id="enquiry"
      className="scroll-mt-24 rounded-xl border bg-card p-5 sm:p-9"
    >
      <p className="text-xs tracking-widest text-primary">{e.eyebrow}</p>
      <h2 className="my-3 font-serif text-4xl">{e.title}</h2>
      <p className="text-sm text-muted-foreground">{e.intro}</p>
      {product && (
        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-lg border border-gold bg-gold/10 p-3 text-sm">
          <span>
            <span className="text-muted-foreground">{e.productLabel}: </span>
            <b>{product.name[locale]}</b>
            {intent && (
              <span className="text-muted-foreground">
                {" "}
                · {e.intents[intent]}
              </span>
            )}
          </span>
          <Link
            href="/robotics#enquiry"
            className="ml-auto inline-flex items-center gap-1 text-primary underline"
          >
            <X size={14} aria-hidden="true" />
            {e.clearProduct}
          </Link>
        </div>
      )}
      <form
        onSubmit={submit}
        onChange={() => {
          setError("");
          setBrief("");
        }}
        className="mt-6 grid gap-7 lg:grid-cols-[1.35fr_1fr]"
      >
        <div className="grid content-start gap-4 sm:grid-cols-2">
          {textFields.map((f) => (
            <label key={f.key} className="text-sm font-medium">
              {e.fields[f.key]}
              {f.required ? " *" : ""}
              <input
                name={f.key}
                type={f.type}
                required={f.required}
                autoComplete={f.autoComplete}
                min={f.type === "number" ? 1 : undefined}
                step={f.type === "number" ? 1 : undefined}
                maxLength={200}
                className={input}
              />
            </label>
          ))}
          <label className="text-sm font-medium">
            {e.fields.type} *
            <select
              name="type"
              required
              defaultValue={projectTypeFor(product)}
              className={input}
            >
              <option value="" disabled>
                {e.fields.typePlaceholder}
              </option>
              {e.projectTypes.map((label, i) => (
                <option key={label} value={String(i)}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            {e.fields.description} *
            <textarea
              rows={3}
              required
              name="description"
              maxLength={5000}
              className={input}
            />
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            {e.fields.requirements}
            <textarea
              rows={3}
              name="requirements"
              maxLength={5000}
              className={input}
            />
          </label>
        </div>
        <DesignFiles
          files={files}
          onChange={(next) => {
            setFiles(next);
            setBrief("");
          }}
          busy={busy}
          setBusy={setBusy}
          text={fileText}
        />
        <div>
          <Button type="submit" disabled={busy}>
            {e.submit}
          </Button>
          {error && (
            <p role="alert" className="mt-3 text-sm text-destructive">
              {error}
            </p>
          )}
          {brief && (
            <div className="mt-4 flex flex-col items-start gap-2">
              <p role="status" className="text-sm">
                {e.ready}
              </p>
              <a
                className="text-primary underline"
                download={e.briefName}
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(brief)
                }
              >
                {e.download}
              </a>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}
