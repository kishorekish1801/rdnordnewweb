"use client";
import { useState, useRef, useEffect } from "react";
import { Box, FileText, FolderOpen, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  acceptFiles,
  extension,
  fileLimits,
  fileProblem,
} from "@/lib/print-quote";
type Translate = (text: string) => string;
const passthrough: Translate = (text) => text;
const fill = (
  t: Translate,
  template: string,
  vars: Record<string, string | number>,
) =>
  Object.entries(vars).reduce(
    (s, [k, v]) => s.replaceAll("{" + k + "}", String(v)),
    t(template),
  );
export function DesignFiles({
  files,
  onChange,
  busy,
  setBusy,
  text: t = passthrough,
}: {
  files: File[];
  onChange: (files: File[]) => void;
  busy: boolean;
  setBusy: (busy: boolean) => void;
  text?: Translate;
}) {
  const picker = useRef<HTMLInputElement>(null),
    replacing = useRef<number | null>(null),
    lock = useRef(false);
  const [drag, setDrag] = useState(false),
    [errors, setErrors] = useState<string[]>([]);
  async function select(batch: File[], index: number | null) {
    if (lock.current || !batch.length) return;
    lock.current = true;
    setBusy(true);
    const next = [...files],
      messages: string[] = [];
    try {
      for (const file of batch.slice(0, fileLimits.maxFiles)) {
        const reason = await fileProblem(file);
        if (reason) {
          messages.push(file.name + ": " + t(reason));
          continue;
        }
        if (
          next.some(
            (f, i) =>
              i !== index &&
              f.name === file.name &&
              f.size === file.size &&
              f.lastModified === file.lastModified,
          )
        ) {
          messages.push(
            fill(t, "{name} is already selected.", { name: file.name }),
          );
          continue;
        }
        if (index === null && next.length >= fileLimits.maxFiles) {
          messages.push(
            fill(t, "Select at most {n} files.", { n: fileLimits.maxFiles }),
          );
          break;
        }
        const bytes = next.reduce(
          (n, f, i) => n + (i === index ? 0 : f.size),
          file.size,
        );
        if (bytes > fileLimits.totalMB * 1024 ** 2) {
          messages.push(
            fill(t, "Combined files must not exceed {n} MB.", {
              n: fileLimits.totalMB,
            }),
          );
          continue;
        }
        if (index !== null) {
          next[index] = file;
          break;
        }
        next.push(file);
      }
      if (batch.length > fileLimits.maxFiles)
        messages.push(
          fill(t, "Only the first {n} files were checked.", {
            n: fileLimits.maxFiles,
          }),
        );
      onChange(next);
    } catch {
      messages.push(t("Unable to read that file. Please choose it again."));
    } finally {
      setErrors(messages);
      setBusy(false);
      lock.current = false;
    }
  }
  function browse(index: number | null) {
    replacing.current = index;
    if (picker.current) {
      picker.current.multiple = index === null;
      picker.current.click();
    }
  }
  return (
    <div>
      <h3 className="font-serif text-2xl">{t("Design files")}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {t(
          "Upload your 3D model, CAD design, technical drawing or reference image. Our team will review your files and get back to you with a quotation.",
        )}
      </p>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          void select(Array.from(e.dataTransfer.files), null);
        }}
        className={
          "mt-5 flex flex-col items-center rounded-xl border-2 border-dashed p-5 text-center " +
          (drag ? "border-primary bg-accent" : "border-primary/35 bg-accent/40")
        }
      >
        <UploadCloud className="my-2 size-8 text-primary" />
        <p className="font-medium">{t("Drop your files here")}</p>
        <p className="my-2 text-xs leading-relaxed text-muted-foreground">
          {t("STL, OBJ, STEP, 3MF, PNG, JPG, JPEG or PDF")}
          <br />
          {fileLimits.maxMB} {t("MB per file")} · {fileLimits.maxFiles}{" "}
          {t("files maximum")} · {fileLimits.totalMB} {t("MB total")}
        </p>
        <input
          type="file"
          multiple
          accept={acceptFiles}
          ref={picker}
          hidden
          onChange={(e) => {
            void select(Array.from(e.target.files ?? []), replacing.current);
            e.target.value = "";
          }}
        />
        <Button
          type="button"
          variant="outline"
          className="my-2 min-h-11"
          disabled={busy}
          onClick={() => browse(null)}
        >
          <FolderOpen />
          {t("Browse Files")}
        </Button>
      </div>
      <p className="mt-3 text-xs text-muted-foreground" role="status">
        {busy
          ? t("Checking files…")
          : t("Local selection only. No files are uploaded.")}
      </p>
      {errors.length > 0 && (
        <ul
          role="alert"
          className="mt-3 rounded-lg border p-3 text-sm text-destructive"
        >
          {errors.map((s, i) => (
            <li key={i} className="break-words">
              {s}
            </li>
          ))}
        </ul>
      )}
      <ul>
        {files.map((file, i) => (
          <li
            key={file.name + ":" + i}
            className="mt-3 min-w-0 rounded-lg border bg-card p-3"
          >
            <Preview file={file} t={t} />
            <p className="mt-2 break-all text-sm font-medium">{file.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {extension(file).toUpperCase()} ·{" "}
              {file.size >= 1048576
                ? (file.size / 1048576).toFixed(1) + " MB"
                : Math.ceil(file.size / 1024) + " KB"}{" "}
              · {t("Selected locally")}
            </p>
            <div className="mt-2 flex gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                aria-label={fill(t, "Replace {name}", { name: file.name })}
                onClick={() => browse(i)}
              >
                {t("Replace")}
              </Button>
              <Button
                type="button"
                variant="ghost"
                disabled={busy}
                aria-label={fill(t, "Remove {name}", { name: file.name })}
                onClick={() => onChange(files.filter((_, j) => j !== i))}
              >
                {t("Remove")}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
function Preview({ file, t }: { file: File; t: Translate }) {
  const ext = extension(file),
    image = ["png", "jpeg", "jpg"].includes(ext),
    pdf = ext === "pdf";
  const [url, setUrl] = useState("");
  useEffect(() => {
    if (!image && !pdf) return;
    const u = URL.createObjectURL(
      file.slice(
        0,
        file.size,
        pdf ? "application/pdf" : ext === "png" ? "image/png" : "image/jpeg",
      ),
    );
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file, image, pdf, ext]);
  if (image && url)
    return (
      <img
        src={url}
        alt={fill(t, "Local preview of {name}", { name: file.name })}
        className="max-h-36 max-w-full rounded object-contain"
      />
    );
  if (pdf && url)
    return (
      <details>
        <summary className="flex cursor-pointer items-center gap-2 text-sm">
          <FileText size={18} />
          {t("PDF preview")}
        </summary>
        <iframe
          sandbox=""
          title={fill(t, "Local PDF: {name}", { name: file.name })}
          src={url}
          className="mt-2 h-48 w-full rounded border"
        />
        <p className="text-xs text-muted-foreground">
          {t("PDF display depends on your browser.")}
        </p>
      </details>
    );
  return (
    <span className="flex items-center gap-2 text-xs text-muted-foreground">
      <Box size={20} />
      {t("Design file · no 3D preview")}
    </span>
  );
}
