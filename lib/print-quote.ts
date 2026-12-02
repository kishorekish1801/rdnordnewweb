export const fileLimits = { maxMB: 25, maxFiles: 12, totalMB: 100 }
const types: Record<string, string[]> = {
  stl: [
    'model/stl',
    'application/sla',
    'application/vnd.ms-pki.stl',
    'application/x-stl',
  ],
  obj: ['model/obj', 'text/plain'],
  step: ['model/step', 'application/step', 'application/x-step', 'text/plain'],
  '3mf': [
    'model/3mf',
    'application/vnd.ms-package.3dmanufacturing-3dmodel+xml',
    'application/zip',
  ],
  jpg: ['image/jpeg'],
  jpeg: ['image/jpeg'],
  png: ['image/png'],
  pdf: ['application/pdf'],
}
export const acceptFiles = Object.keys(types)
  .map((e) => '.' + e)
  .join(',')
export const extension = (f: File) =>
  f.name.includes('.') ? f.name.split('.').pop()!.toLowerCase() : ''
export async function fileProblem(file: File) {
  const ext = extension(file)
  if (!Object.hasOwn(types, ext))
    return 'Unsupported extension. Choose a listed model, document or image format.'
  if (!file.size) return 'The file is empty.'
  if (file.size > fileLimits.maxMB * 1024 ** 2)
    return `Exceeds the ${fileLimits.maxMB} MB limit.`
  if (
    file.type &&
    file.type !== 'application/octet-stream' &&
    !types[ext].includes(file.type)
  )
    return 'The reported file type does not match its extension.'
  const signatures: Record<string, number[]> = {
    png: [137, 80, 78, 71, 13, 10, 26, 10],
    jpg: [255, 216, 255],
    jpeg: [255, 216, 255],
    pdf: [37, 80, 68, 70, 45],
    '3mf': [80, 75, 3, 4],
  }
  if (signatures[ext]) {
    const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer())
    if (!signatures[ext].every((b, i) => bytes[i] === b))
      return 'The contents do not match this file format.'
  }
  return null
}
export type QuoteResult =
  { status: 'unavailable' } | { status: 'saved'; reference: string }
export type SaveQuote = (
  details: FormData,
  files: readonly File[],
) => Promise<QuoteResult>
// A production adapter must revalidate inputs and return a reference only after the request and its private files are committed.
export const saveQuote: SaveQuote = async () => ({ status: 'unavailable' })
