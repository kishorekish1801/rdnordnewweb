"use client";
import { useState, type FormEvent } from "react";
import { ArrowRight, Download } from "lucide-react";
import { DesignFiles } from "@/components/custom-print/design-files";
import { Button } from "@/components/ui/button";
const control =
  "mt-1.5 block w-full rounded-md border bg-background px-3 py-2.5 text-base font-normal focus-visible:outline-primary";
function Field({
  name,
  type = "text",
  optional = false,
  hint,
  auto,
}: {
  name: string;
  type?: string;
  optional?: boolean;
  hint?: string;
  auto?: string;
}) {
  return (
    <label className="text-sm font-medium">
      {name}
      {optional ? " (optional)" : " *"}
      <input
        name={name}
        type={type}
        required={!optional}
        className={control}
        placeholder={hint}
        autoComplete={auto}
        min={type === "number" ? 1 : undefined}
        step={type === "number" ? 1 : undefined}
        maxLength={180}
      />
    </label>
  );
}
export function PrototypeForm() {
  const [files, setFiles] = useState<File[]>([]),
    [busy, setBusy] = useState(false),
    [brief, setBrief] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    for (const field of Array.from(form.elements)) {
      if (
        (field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement) &&
        field.required &&
        !field.value.trim()
      ) {
        field.setCustomValidity("Please enter a value.");
        field.reportValidity();
        field.setCustomValidity("");
        return;
      }
    }
    setBrief(
      [
        "RD NORDFAB — Engineering quote brief (not sent)",
        "",
        ...Array.from(new FormData(form), ([k, v]) => `${k}: ${v}`),
        "",
        "Attachments to include separately:",
        ...files.map((f) => `${f.name} (${f.size} bytes)`),
      ].join("\n"),
    );
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([brief], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "RD-NORDFAB-prototype-brief.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section
      id="quote"
      className="scroll-mt-24 rounded-xl border bg-card p-5 sm:p-9"
    >
      <p className="text-xs tracking-widest text-primary">
        05 / PROJECT INTAKE
      </p>
      <h2 className="mt-3 font-serif text-4xl">Custom Prototype Request</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Prepare a downloadable engineering brief. Online submission is not
        connected; details and files stay in your browser. Required fields are
        marked *.
      </p>
      <form
        onSubmit={submit}
        onChange={() => setBrief("")}
        className="mt-8 grid gap-7 lg:grid-cols-[1.5fr_1fr]"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="Full Name" auto="name" />
          <Field name="Company Name" auto="organization" optional />
          <Field name="Email" type="email" auto="email" />
          <Field name="Phone Number" type="tel" auto="tel" optional />
          <Field name="Project Name" />
          <Field name="Required Quantity" type="number" />
          <label className="text-sm font-medium sm:col-span-2">
            Project Description *
            <textarea
              name="Project Description"
              rows={3}
              required
              maxLength={5000}
              className={control}
            />
          </label>
          <Field name="Application / Intended Use" />
          <Field
            name="Approximate Dimensions in mm"
            hint="Length × width × height"
          />
          <label className="text-sm font-medium">
            Preferred Material
            <select name="Preferred Material" className={control}>
              {["Please recommend", "PLA", "PETG", "ABS", "TPU", "Resin"].map(
                (v) => (
                  <option key={v}>{v}</option>
                ),
              )}
            </select>
          </label>
          <Field name="Delivery Country" auto="country-name" />
          <label className="text-sm font-medium sm:col-span-2">
            Additional Technical Requirements
            <textarea
              name="Additional Technical Requirements"
              rows={3}
              maxLength={5000}
              className={control}
            />
          </label>
        </div>
        <DesignFiles
          files={files}
          onChange={(f) => {
            setFiles(f);
            setBrief("");
          }}
          busy={busy}
          setBusy={setBusy}
        />
        <div className="lg:col-span-2">
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" required className="mt-1 accent-primary" />I
            consent to including my contact details and selected file names in
            this local quote brief.
          </label>
          <Button type="submit" disabled={busy} className="mt-5">
            Request Engineering Quote <ArrowRight />
          </Button>
          {brief && (
            <div className="mt-4 rounded-lg border p-4">
              <p role="status">
                Your brief is ready. Nothing has been sent. Download it and
                share your design files separately with RD NORDFAB.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={download}
                className="mt-3"
              >
                <Download />
                Download brief
              </Button>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}
