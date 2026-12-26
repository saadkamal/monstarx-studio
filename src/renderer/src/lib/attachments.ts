/**
 * Reading the files people attach. Documents become text and pictures become
 * small `data:` URLs, all inside this sandboxed window: a damaged or hostile
 * file meets parsers that cannot reach the rest of the computer.
 */

import type { Attachment, DocumentAttachment, DocumentRead, ImageAttachment } from '@shared/types'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import {
  DocumentError,
  decodeText,
  estimateTokens,
  labelled,
  OFFICE_FORMATS,
  type OfficeFormat,
  officeText,
  pageText,
  tidyText,
} from './documents'

export type AttachmentProblem =
  /** Not a kind of file the app reads. */
  | 'unsupported'
  /** An older Office file, or an Apple one, which has to be saved in another format first. */
  | 'convertFirst'
  /** An image the window cannot decode, such as HEIC. */
  | 'imageFormat'
  /** An image, for a model that reads none. */
  | 'imagesUnsupported'
  | 'tooLarge'
  /** More text than any model reads at once. */
  | 'tooLong'
  /** A document with nothing to read, such as a scan. */
  | 'noText'
  | 'locked'
  | 'unreadable'

export class AttachmentError extends Error {
  constructor(readonly problem: AttachmentProblem) {
    super(problem)
  }
}

/** PDFs and Office files larger than this are refused before they are read. */
const MAX_DOCUMENT_BYTES = 64 * 1024 * 1024
const MAX_TEXT_FILE_BYTES = 16 * 1024 * 1024
const MAX_IMAGE_FILE_BYTES = 48 * 1024 * 1024
/** About a million tokens: more than any model here reads at once. */
const MAX_TEXT_LENGTH = 4_000_000

/** Pictures are scaled to fit within these, which keeps a model's reading of them quick. */
const MAX_IMAGE_SIDE = 2048
const MAX_IMAGE_PIXELS = 2_400_000
/** A PNG, WebP or GIF that fits and is no larger than this is sent as it is. */
const MAX_UNCHANGED_IMAGE_BYTES = 4 * 1024 * 1024
const UNCHANGED_IMAGE_TYPES = new Set(['image/png', 'image/webp', 'image/gif'])
/** Every image model counts its pictures in patches of about this many pixels. */
const PIXELS_PER_IMAGE_TOKEN = 32 * 32

const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp', 'avif'])
/** Images people have that the window cannot decode. */
const UNREADABLE_IMAGE_EXTENSIONS = new Set(['heic', 'heif', 'tif', 'tiff', 'psd', 'raw', 'dng'])
/** Formats that need saving as something else first. */
const CONVERT_FIRST = new Set(['doc', 'xls', 'ppt', 'pages', 'numbers', 'key'])

/** Reads a file into an attachment, or throws an AttachmentError saying why it cannot be one. */
export async function readAttachment(
  file: File,
  options: { images: boolean },
): Promise<Attachment> {
  const extension = extensionOf(file.name)
  if (IMAGE_EXTENSIONS.has(extension) || UNREADABLE_IMAGE_EXTENSIONS.has(extension)) {
    if (!options.images) throw new AttachmentError('imagesUnsupported')
    if (UNREADABLE_IMAGE_EXTENSIONS.has(extension)) throw new AttachmentError('imageFormat')
    return readImage(file)
  }
  if (CONVERT_FIRST.has(extension)) throw new AttachmentError('convertFirst')
  return readDocument(file, extension)
}

/** The text of a document the agent reads, or a word for why there is none. */
export async function documentText(name: string, data: Uint8Array): Promise<DocumentRead> {
  try {
    const file = new File([data as Uint8Array<ArrayBuffer>], name)
    return { text: (await readDocument(file, extensionOf(name))).text }
  } catch (error) {
    return { problem: error instanceof AttachmentError ? error.problem : 'unreadable' }
  }
}

async function readDocument(file: File, extension: string): Promise<DocumentAttachment> {
  const office = OFFICE_FORMATS.find((format) => format === extension)
  const binary = extension === 'pdf' || office !== undefined
  if (file.size > (binary ? MAX_DOCUMENT_BYTES : MAX_TEXT_FILE_BYTES)) {
    throw new AttachmentError('tooLarge')
  }
  const bytes = new Uint8Array(await file.arrayBuffer())
  let text: string
  if (extension === 'pdf') text = await readPdf(bytes)
  else if (office) text = readOffice(bytes, office)
  else {
    const decoded = decodeText(bytes)
    if (decoded === null) throw new AttachmentError('unsupported')
    // Code keeps its layout; only the end is trimmed.
    text = decoded.trimEnd()
  }
  if (text.trim() === '') throw new AttachmentError('noText')
  if (text.length > MAX_TEXT_LENGTH) throw new AttachmentError('tooLong')
  return { kind: 'document', name: file.name, sizeBytes: file.size, text }
}

function readOffice(bytes: Uint8Array, format: OfficeFormat): string {
  try {
    return officeText(bytes, format)
  } catch (error) {
    throw new AttachmentError(error instanceof DocumentError ? error.problem : 'unreadable')
  }
}

// --- PDFs ---------------------------------------------------------------------------

/**
 * The character maps PDFs in Chinese, Japanese and Korean refer to by name,
 * bundled with the app: the window may not fetch anything, and each loads
 * only when a PDF needs it.
 */
const CMAP_FOLDER = '../../../../node_modules/pdfjs-dist/cmaps/'
const CMAPS = import.meta.glob<string>('../../../../node_modules/pdfjs-dist/cmaps/*.bcmap', {
  query: '?inline',
  import: 'default',
})

/** Hands pdf.js its bundled data files; it reads only character maps when it extracts text. */
class BundledData {
  async fetch({ kind, filename }: { kind: string; filename: string }): Promise<Uint8Array> {
    const load = kind === 'cMapUrl' ? CMAPS[`${CMAP_FOLDER}${filename}`] : undefined
    if (!load) throw new Error(`${filename} is not bundled with the app.`)
    const dataUrl = await load()
    const binary = atob(dataUrl.slice(dataUrl.indexOf(',') + 1))
    return Uint8Array.from(binary, (char) => char.charCodeAt(0))
  }
}

let pdfjs: Promise<typeof import('pdfjs-dist')> | null = null

/** pdf.js is large, so it loads the first time a PDF is attached. */
function loadPdfJs(): Promise<typeof import('pdfjs-dist')> {
  pdfjs ??= Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ]).then(([library, worker]) => {
    library.GlobalWorkerOptions.workerSrc = worker.default
    return library
  })
  return pdfjs
}

async function readPdf(bytes: Uint8Array): Promise<string> {
  const library = await loadPdfJs()
  const task = library.getDocument({
    data: bytes,
    // Text is all that is wanted: no fonts, network or WebAssembly.
    useWorkerFetch: false,
    useWasm: false,
    disableFontFace: true,
    useSystemFonts: false,
    cMapUrl: 'bundled/',
    BinaryDataFactory: BundledData,
    verbosity: library.VerbosityLevel.ERRORS,
  })
  let document: PDFDocumentProxy
  try {
    document = await task.promise
  } catch (error) {
    void task.destroy()
    const locked = error instanceof Error && error.name === 'PasswordException'
    throw new AttachmentError(locked ? 'locked' : 'unreadable')
  }
  try {
    const pages: string[] = []
    for (let number = 1; number <= document.numPages; number += 1) {
      const page = await document.getPage(number)
      pages.push(pageText((await page.getTextContent()).items))
      page.cleanup()
    }
    return tidyText(labelled(pages, 'Page'))
  } catch {
    throw new AttachmentError('unreadable')
  } finally {
    void task.destroy()
  }
}

// --- Images -------------------------------------------------------------------------

async function readImage(file: File): Promise<ImageAttachment> {
  if (file.size > MAX_IMAGE_FILE_BYTES) throw new AttachmentError('tooLarge')
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new AttachmentError('imageFormat')
  }
  try {
    const { width, height } = bitmap
    const scale = Math.min(
      1,
      MAX_IMAGE_SIDE / Math.max(width, height),
      Math.sqrt(MAX_IMAGE_PIXELS / (width * height)),
    )
    const common = { kind: 'image' as const, name: file.name, sizeBytes: file.size }
    // A JPEG is always redrawn: that turns a photo the right way up and drops
    // its metadata, such as where it was taken.
    if (
      scale === 1 &&
      UNCHANGED_IMAGE_TYPES.has(file.type) &&
      file.size <= MAX_UNCHANGED_IMAGE_BYTES
    ) {
      return { ...common, dataUrl: await dataUrlOf(file), width, height }
    }
    const scaledWidth = Math.max(1, Math.round(width * scale))
    const scaledHeight = Math.max(1, Math.round(height * scale))
    const canvas = new OffscreenCanvas(scaledWidth, scaledHeight)
    const context = canvas.getContext('2d')
    if (!context) throw new AttachmentError('unreadable')
    // JPEG has no transparency; see-through parts become white rather than black.
    context.fillStyle = '#fff'
    context.fillRect(0, 0, scaledWidth, scaledHeight)
    context.drawImage(bitmap, 0, 0, scaledWidth, scaledHeight)
    const jpeg = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.9 })
    return { ...common, dataUrl: await dataUrlOf(jpeg), width: scaledWidth, height: scaledHeight }
  } finally {
    bitmap.close()
  }
}

function dataUrlOf(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new AttachmentError('unreadable'))
    reader.readAsDataURL(blob)
  })
}

// --- Describing attachments -----------------------------------------------------------

/** "pdf" for "Report.PDF"; empty for a name without an extension. */
export function extensionOf(name: string): string {
  const dot = name.lastIndexOf('.')
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : ''
}

/** Roughly what an attachment adds to the conversation, in tokens. */
export function attachmentTokens(attachment: Attachment): number {
  return attachment.kind === 'document'
    ? estimateTokens(attachment.text)
    : Math.ceil((attachment.width * attachment.height) / PIXELS_PER_IMAGE_TOKEN)
}
