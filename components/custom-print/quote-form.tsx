'use client'
import {
  useRef,
  useState,
  type FormEvent,
  type InputHTMLAttributes,
} from 'react'
import { ArrowRight, Download, ShieldCheck, LoaderCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DesignFiles } from './design-files'
import { saveQuote } from '@/lib/print-quote'
const control =
  'mt-1.5 block min-h-11 w-full min-w-0 rounded-lg border bg-background px-3 py-2 text-base font-normal focus-visible:outline-2 sm:text-sm'
function Field({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="min-w-0 text-sm font-medium">
      {label}
      {props.required ? ' *' : ''}
      <input {...props} className={control} />
    </label>
  )
}
function Select({
  label,
  options,
  name,
}: {
  label: string
  options: string[]
  name: string
}) {
  return (
    <label className="min-w-0 text-sm font-medium">
      {label}
      <select name={name} className={control}>
        {options.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  )
}
export function QuoteForm() {
  const [files, setFiles] = useState<File[]>([]),
    [checking, setChecking] = useState(false),
    [sending, setSending] = useState(false),
    [message, setMessage] = useState(''),
    [receipt, setReceipt] = useState(''),
    [draft, setDraft] = useState(false),
    [custom, setCustom] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (checking || sending) return
    setMessage('')
    setDraft(false)
    if (!files.length) {
      setMessage(
        'Select at least one design file or reference image before submitting.',
      )
      return
    }
    const data = new FormData(e.currentTarget)
    for (const key of ['Project name', 'Full name', 'Project description']) {
      if (!String(data.get(key) ?? '').trim()) {
        setMessage('Please complete ' + key.toLowerCase() + '.')
        return
      }
    }
    setSending(true)
    try {
      const response = await saveQuote(data, files)
      if (response.status === 'saved' && response.reference)
        setReceipt(response.reference)
      else {
        setMessage(
          'Your brief is ready, but online submission is not connected. Nothing was sent or saved. You can download your project details below.',
        )
        setDraft(true)
      }
    } catch {
      setMessage(
        'We could not confirm receipt. Your details are still here; please try again.',
      )
    } finally {
      setSending(false)
    }
  }
  function download() {
    if (!form.current) return
    const data = new FormData(form.current)
    const text = [
      'RD NORDFAB — local quote brief (not submitted)',
      '',
      ...Array.from(data, ([k, v]) => `${k}: ${v}`),
      '',
      'File list (files not included):',
      ...files.map((f) => `${f.name} — ${f.size} bytes`),
    ].join('\n')
    const url = URL.createObjectURL(
      new Blob([text], { type: 'text/plain;charset=utf-8' }),
    )
    const a = document.createElement('a')
    a.href = url
    a.download = 'rd-nordfab-quote-brief.txt'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <section
      id="quote"
      className="scroll-mt-24 overflow-hidden rounded-2xl border bg-card"
    >
      <div className="border-b bg-brand-deep px-6 py-7 text-brand-deep-foreground sm:px-9">
        <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-gold">
          Project intake
        </p>
        <h2 className="mt-2 font-serif text-4xl">Request a quote</h2>
        <p className="mt-2 text-sm">
          Tell us what you want to make. Every quotation is reviewed by our
          team.
        </p>
      </div>
      {receipt ? (
        <div role="status" className="p-8">
          <h3 className="font-serif text-3xl">
            Thank you for choosing RD NORDFAB!
          </h3>
          <p className="my-3">
            Your custom printing request has been received. Our team will review
            your requirements and contact you with the next steps.
          </p>
          <p>Request reference: {receipt}</p>
        </div>
      ) : (
        <form
          ref={form}
          onSubmit={submit}
          onChange={() => {
            setMessage('')
            setDraft(false)
          }}
          className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[.85fr_1.4fr]"
        >
          <div className="min-w-0">
            <DesignFiles
              files={files}
              onChange={(f) => {
                setFiles(f)
                setMessage('')
                setDraft(false)
              }}
              busy={checking || sending}
              setBusy={setChecking}
            />
            <aside className="mt-5 flex gap-2 rounded-lg bg-secondary/60 p-4 text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck size={18} className="shrink-0" />
              Preview mode: files and contact details stay in this tab.
              Refreshing clears your draft.
            </aside>
          </div>
          <fieldset disabled={sending} className="min-w-0">
            <legend className="mb-2 font-serif text-2xl">
              Project details
            </legend>
            <p className="mb-5 text-xs text-muted-foreground">
              Fields marked * are required.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Project Name"
                name="Project name"
                required
                maxLength={140}
              />
              <Field
                label="Full Name"
                name="Full name"
                autoComplete="name"
                required
                maxLength={120}
              />
              <Field
                label="Email Address"
                name="Email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
              <Field
                label="Phone Number (optional)"
                name="Phone"
                type="tel"
                autoComplete="tel"
                maxLength={40}
              />
              <label className="text-sm font-medium sm:col-span-2">
                Project Description *
                <textarea
                  className={control}
                  name="Project description"
                  rows={3}
                  required
                  maxLength={5000}
                />
              </label>
              <fieldset className="sm:col-span-2">
                <legend className="mb-2 text-sm font-medium">
                  Product dimensions (mm, if known)
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {['Length', 'Width', 'Height'].map((s) => (
                    <Field
                      key={s}
                      label={s}
                      name={s + ' (mm)'}
                      type="number"
                      step="any"
                      min="0.001"
                    />
                  ))}
                </div>
              </fieldset>
              <Field
                label="Quantity"
                name="Quantity"
                required
                type="number"
                step={1}
                min={1}
                defaultValue={1}
              />
              <Select
                label="Material"
                name="Material"
                options={[
                  'Other / Not Sure',
                  'PLA',
                  'PETG',
                  'ABS',
                  'TPU',
                  'Resin',
                ]}
              />
              <label className="flex items-center gap-2 text-sm sm:col-span-2">
                <input
                  className="size-4 accent-primary"
                  name="Material guidance requested"
                  value="Yes"
                  type="checkbox"
                />
                I need help selecting the right material.
              </label>
              <label className="text-sm font-medium">
                Colour
                <select
                  className={control}
                  name="Colour"
                  onChange={(e) =>
                    setCustom(e.target.value === 'Custom Colour')
                  }
                >
                  {[
                    'Not Sure',
                    'Black',
                    'White',
                    'Grey',
                    'Red',
                    'Blue',
                    'Green',
                    'Yellow',
                    'Custom Colour',
                  ].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <Select
                label="Delivery Country"
                name="Requested destination"
                options={[
                  'Sweden',
                  'Denmark',
                  'Finland',
                  'Norway',
                  'Germany',
                  'Netherlands',
                  'Other European destination',
                ]}
              />
              {custom && (
                <Field
                  label="Custom colour reference"
                  name="Custom colour reference"
                  required
                  maxLength={120}
                />
              )}
              <label className="text-sm font-medium sm:col-span-2">
                Additional Instructions
                <textarea
                  name="Additional instructions"
                  className={control}
                  rows={2}
                  maxLength={3000}
                  placeholder="Delivery destination details, finish or tolerances…"
                />
              </label>
            </div>
            <label className="mt-5 flex items-start gap-2 text-sm">
              <input
                className="mt-0.5 size-4 shrink-0 accent-primary"
                type="checkbox"
                name="Privacy consent"
                value="Yes"
                required
              />
              I consent to RD NORDFAB using my files and contact details to
              review this quote request. *
            </label>
            <Button
              type="submit"
              className="mt-5 min-h-11 px-5"
              disabled={checking || sending}
            >
              {sending ? 'Submitting…' : 'Submit Quote Request'}
              {sending ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <ArrowRight />
              )}
            </Button>
            <div aria-live="polite">
              {message && (
                <p className="mt-4 rounded-lg border bg-background p-4 text-sm">
                  {message}
                </p>
              )}
              {draft && (
                <Button
                  type="button"
                  variant="outline"
                  className="mt-3 min-h-11"
                  onClick={download}
                >
                  <Download />
                  Download local brief
                </Button>
              )}
            </div>
          </fieldset>
        </form>
      )}
    </section>
  )
}
