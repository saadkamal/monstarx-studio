/**
 * Turning document files into the text a model reads. Pure functions over
 * bytes, so they work the same in the window and in tests. PDFs are read in
 * `attachments.ts`, with pdf.js.
 */

import { strFromU8, type UnzipFileFilter, unzipSync } from 'fflate'

/** Office formats read from the XML inside their zip files. */
export type OfficeFormat = 'docx' | 'pptx' | 'xlsx' | 'odt' | 'odp' | 'ods'

export const OFFICE_FORMATS: readonly OfficeFormat[] = ['docx', 'pptx', 'xlsx', 'odt', 'odp', 'ods']

/** A part of a zip larger than this is not unpacked: no real document needs it. */
const MAX_PART_BYTES = 256 * 1024 * 1024

export class DocumentError extends Error {
  constructor(readonly problem: 'unreadable' | 'noText') {
    super(problem)
  }
}

// --- Plain text -------------------------------------------------------------------

/** How much of the start of a file is checked for the zero bytes that mark binary data. */
const BINARY_CHECK_BYTES = 8192

/**
 * Reads a text file: UTF-8, or UTF-16 with a byte order mark. Text in no
 * Unicode encoding is read as Windows-1252, the usual older encoding of
 * Western text, which decodes any byte. Returns null for binary data.
 */
export function decodeText(bytes: Uint8Array): string | null {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder('utf-16le').decode(bytes)
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder('utf-16be').decode(bytes)
  if (bytes.subarray(0, BINARY_CHECK_BYTES).includes(0)) return null
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    return new TextDecoder('windows-1252').decode(bytes)
  }
}

// --- Office documents -------------------------------------------------------------

/** Reads the text of a Word, PowerPoint, Excel or OpenDocument file. */
export function officeText(bytes: Uint8Array, format: OfficeFormat): string {
  let parts: Record<string, Uint8Array>
  try {
    parts = unzipSync(bytes, { filter: partsOf(format) })
  } catch {
    throw new DocumentError('unreadable')
  }
  const xml = (name: string) => (parts[name] ? strFromU8(parts[name]) : null)
  let text: string
  switch (format) {
    case 'docx': {
      const body = xml('word/document.xml')
      if (body === null) throw new DocumentError('unreadable')
      text = xmlText(body, OOXML)
      break
    }
    case 'pptx':
      text = labelled(
        numbered(parts, /^ppt\/slides\/slide(\d+)\.xml$/).map((part) =>
          xmlText(strFromU8(part), OOXML),
        ),
        'Slide',
      )
      break
    case 'xlsx':
      text = workbookText(parts)
      break
    default: {
      const content = xml('content.xml')
      if (content === null) throw new DocumentError('unreadable')
      text = xmlText(content, ODF)
    }
  }
  const tidy = tidyText(text)
  if (tidy === '') throw new DocumentError('noText')
  return tidy
}

/** Unpacks only the parts that hold a format's text, and none that claims to be huge. */
function partsOf(format: OfficeFormat): UnzipFileFilter {
  const wanted: Record<OfficeFormat, RegExp> = {
    docx: /^word\/document\.xml$/,
    pptx: /^ppt\/slides\/slide\d+\.xml$/,
    xlsx: /^xl\/(workbook\.xml|sharedStrings\.xml|_rels\/workbook\.xml\.rels|worksheets\/[^/]+\.xml)$/,
    odt: /^content\.xml$/,
    odp: /^content\.xml$/,
    ods: /^content\.xml$/,
  }
  return (file) => wanted[format].test(file.name) && file.originalSize <= MAX_PART_BYTES
}

/** Parts whose names end in a number, in that number's order: slide1, slide2, … slide10. */
function numbered(parts: Record<string, Uint8Array>, pattern: RegExp): Uint8Array[] {
  return Object.entries(parts)
    .map(([name, part]) => [Number(pattern.exec(name)?.[1]), part] as const)
    .filter(([number]) => Number.isFinite(number))
    .sort(([a], [b]) => a - b)
    .map(([, part]) => part)
}

/** Joins the text of pages or slides, each under its number, so a model can refer to them. */
export function labelled(parts: string[], label: 'Page' | 'Slide'): string {
  if (parts.length === 1) return parts[0] ?? ''
  return parts
    .map((text, index) => [index + 1, text.trim()] as const)
    .filter(([, text]) => text !== '')
    .map(([number, text]) => `[${label} ${number}]\n${text}`)
    .join('\n\n')
}

/** A PDF page's text, from the runs pdf.js finds on it. */
export function pageText(items: readonly ({ str: string; hasEOL: boolean } | object)[]): string {
  let text = ''
  for (const item of items) {
    if (!('str' in item)) continue // a marker, not text
    text += item.str
    if (item.hasEOL) text += '\n'
  }
  return text
}

/** Spaces at line ends go, and runs of blank lines become one. */
export function tidyText(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t ]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

// --- XML ------------------------------------------------------------------------

/** How a format lays text out in XML, by local element name. */
interface XmlDialect {
  /** Only text inside these elements is the document's. */
  text: ReadonlySet<string>
  /** Elements that end a line of text when they close. */
  paragraphs: ReadonlySet<string>
  tabs: ReadonlySet<string>
  breaks: ReadonlySet<string>
  /** Elements that stand for spaces, with their count in a `c` attribute. */
  spaces: ReadonlySet<string>
  cells: ReadonlySet<string>
  rows: ReadonlySet<string>
  /** Elements whose contents are settings, not text: tab stops, for example. */
  skipped: ReadonlySet<string>
  /** Whether runs of white space in text collapse to one space, as in ODF. */
  collapsesSpace: boolean
}

/** Word and PowerPoint: text in `w:t` and `a:t` runs. */
const OOXML: XmlDialect = {
  text: new Set(['t']),
  paragraphs: new Set(['p']),
  tabs: new Set(['tab']),
  breaks: new Set(['br', 'cr']),
  spaces: new Set(),
  cells: new Set(['tc']),
  rows: new Set(['tr']),
  // Tab stops, field codes and deleted text are not text; a fallback repeats a text box's text.
  skipped: new Set(['tabs', 'tabLst', 'instrText', 'delText', 'Fallback']),
  collapsesSpace: false,
}

/** OpenDocument: text straight inside paragraphs and headings. */
const ODF: XmlDialect = {
  text: new Set(['p', 'h']),
  paragraphs: new Set(['p', 'h']),
  tabs: new Set(['tab']),
  breaks: new Set(['line-break']),
  spaces: new Set(['s']),
  cells: new Set(['table-cell']),
  rows: new Set(['table-row']),
  skipped: new Set(['annotation', 'note-citation', 'tracked-changes']),
  collapsesSpace: true,
}

/**
 * Declarations, comments, CDATA, tags and text. Groups: 1 CDATA, 2 a closing
 * slash, 3 the local name, 4 attributes, 5 a self-closing slash, 6 text.
 */
const XML_TOKEN =
  /<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!\[CDATA\[([\s\S]*?)\]\]>|<![^>]*>|<(\/?)(?:[\w.-]+:)?([\w.-]+)([^>]*?)(\/?)>|([^<]+)/g

/** What ends a table cell's text. */
const CELL_END = ' | '

/** The text of an Office XML part, laid out as lines, with table cells split by " | ". */
export function xmlText(xml: string, dialect: XmlDialect): string {
  const out: string[] = []
  let inText = 0
  let inParagraph = 0
  let skipped = 0
  let cells = 0
  /** Drops the spaces that end the text so far, without copying all of it. */
  const trimEnd = () => {
    while (out.length > 0 && out.at(-1) !== CELL_END) {
      const last = (out.at(-1) ?? '').replace(/[ \t]+$/, '')
      if (last !== '') {
        out[out.length - 1] = last
        return
      }
      out.pop()
    }
  }

  for (const match of xml.matchAll(XML_TOKEN)) {
    const [, cdata, closing, name, attributes = '', selfClosing, text] = match
    if (text !== undefined || cdata !== undefined) {
      if (inText > 0 && skipped === 0) {
        const value = cdata ?? decodeEntities(text ?? '')
        out.push(dialect.collapsesSpace ? value.replace(/\s+/g, ' ') : value)
      }
      continue
    }
    if (name === undefined) continue // a declaration or a comment

    if (closing === '/') {
      if (dialect.skipped.has(name)) {
        skipped = Math.max(0, skipped - 1)
        continue
      }
      if (skipped > 0) continue
      if (dialect.text.has(name)) inText = Math.max(0, inText - 1)
      if (dialect.paragraphs.has(name)) {
        inParagraph = Math.max(0, inParagraph - 1)
        // Paragraphs in a table cell run on; the cell ends the line's part.
        out.push(cells > 0 ? ' ' : '\n')
      }
      if (dialect.cells.has(name)) {
        cells = Math.max(0, cells - 1)
        trimEnd()
        out.push(CELL_END)
      } else if (dialect.rows.has(name)) {
        // Empty cells at the end of a row leave nothing behind.
        while (out.at(-1) === CELL_END) out.pop()
        out.push('\n')
      }
      continue
    }

    const empty = selfClosing === '/'
    if (dialect.skipped.has(name)) {
      if (!empty) skipped += 1
      continue
    }
    if (skipped > 0) continue
    if (!empty) {
      if (dialect.text.has(name)) inText += 1
      if (dialect.paragraphs.has(name)) inParagraph += 1
      if (dialect.cells.has(name)) cells += 1
    }
    // Tabs and breaks sit beside the text in a paragraph, not inside it.
    if (inParagraph === 0) continue
    if (dialect.tabs.has(name)) out.push('\t')
    else if (dialect.breaks.has(name)) out.push('\n')
    else if (dialect.spaces.has(name)) out.push(' '.repeat(spaceCount(attributes)))
  }
  return out.join('')
}

function spaceCount(attributes: string): number {
  const count = Number(/\bc="(\d+)"/.exec(attributes)?.[1] ?? 1)
  return Math.min(Math.max(count, 1), 1000)
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
}

export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, body: string) => {
    if (body[0] !== '#') return NAMED_ENTITIES[body] ?? entity
    const code =
      body[1] === 'x' || body[1] === 'X' ? parseInt(body.slice(2), 16) : Number(body.slice(1))
    return Number.isInteger(code) && code > 0 && code <= 0x10ffff
      ? String.fromCodePoint(code)
      : entity
  })
}

// --- Spreadsheets -------------------------------------------------------------------

/** Each sheet under its name, as rows of cells split by tabs. */
function workbookText(parts: Record<string, Uint8Array>): string {
  const read = (name: string) => (parts[name] ? strFromU8(parts[name]) : '')
  const workbook = read('xl/workbook.xml')
  if (!workbook) throw new DocumentError('unreadable')
  const shared = sharedStrings(read('xl/sharedStrings.xml'))
  const targets = relationshipTargets(read('xl/_rels/workbook.xml.rels'))
  const sheets: string[] = []
  for (const sheet of workbook.matchAll(/<(?:\w+:)?sheet\b([^>]*)\/?>/g)) {
    const attributes = sheet[1] ?? ''
    const name = decodeEntities(/\bname="([^"]*)"/.exec(attributes)?.[1] ?? '')
    const id = /\br:id="([^"]*)"/.exec(attributes)?.[1] ?? ''
    const target = targets.get(id)
    const xml = target ? read(`xl/${target.replace(/^\/?xl\//, '')}`) : ''
    const rows = sheetRows(xml, shared)
    if (rows) sheets.push(`[Sheet: ${name}]\n${rows}`)
  }
  return sheets.join('\n\n')
}

function sharedStrings(xml: string): string[] {
  return [...xml.matchAll(/<(?:\w+:)?si\b[^>]*>([\s\S]*?)<\/(?:\w+:)?si>/g)].map((item) =>
    [...(item[1] ?? '').matchAll(/<(?:\w+:)?t\b[^>]*(?<!\/)>([\s\S]*?)<\/(?:\w+:)?t>/g)]
      .map((run) => decodeEntities(run[1] ?? ''))
      .join(''),
  )
}

function relationshipTargets(xml: string): Map<string, string> {
  const targets = new Map<string, string>()
  for (const relationship of xml.matchAll(/<(?:\w+:)?Relationship\b([^>]*)\/?>/g)) {
    const attributes = relationship[1] ?? ''
    const id = /\bId="([^"]*)"/.exec(attributes)?.[1]
    const target = /\bTarget="([^"]*)"/.exec(attributes)?.[1]
    if (id && target) targets.set(id, target)
  }
  return targets
}

/** A sheet's rows, each cell placed in its column so blank cells keep the others aligned. */
function sheetRows(xml: string, shared: string[]): string {
  const lines: string[] = []
  for (const row of xml.matchAll(/<(?:\w+:)?row\b[^>]*(?<!\/)>([\s\S]*?)<\/(?:\w+:)?row>/g)) {
    const cells: string[] = []
    for (const cell of (row[1] ?? '').matchAll(
      /<(?:\w+:)?c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g,
    )) {
      const attributes = cell[1] ?? ''
      const body = cell[2] ?? ''
      const column = columnIndex(/\br="([A-Z]+)\d+"/.exec(attributes)?.[1]) ?? cells.length
      const value = cellValue(/\bt="(\w+)"/.exec(attributes)?.[1], body, shared)
      if (value === '' || column > 16_384) continue
      while (cells.length < column) cells.push('')
      cells[column] = value.replace(/\s+/g, ' ')
    }
    if (cells.some((cell) => cell !== '')) lines.push(cells.join('\t'))
  }
  return lines.join('\n')
}

function cellValue(type: string | undefined, body: string, shared: string[]): string {
  if (type === 'inlineStr') {
    return [...body.matchAll(/<(?:\w+:)?t\b[^>]*(?<!\/)>([\s\S]*?)<\/(?:\w+:)?t>/g)]
      .map((run) => decodeEntities(run[1] ?? ''))
      .join('')
  }
  const raw = decodeEntities(/<(?:\w+:)?v>([\s\S]*?)<\/(?:\w+:)?v>/.exec(body)?.[1] ?? '')
  if (type === 's') return shared[Number(raw)] ?? ''
  if (type === 'b') return raw === '1' ? 'TRUE' : raw === '0' ? 'FALSE' : raw
  return raw
}

/** "A" → 0, "Z" → 25, "AA" → 26. */
function columnIndex(letters: string | undefined): number | null {
  if (!letters) return null
  let index = 0
  for (const letter of letters) index = index * 26 + (letter.charCodeAt(0) - 64)
  return index - 1
}

// --- Size -------------------------------------------------------------------------

/**
 * Roughly how many tokens a text takes. Models split most Latin-script text
 * into a token per four characters or so, other alphabets into one per two,
 * and Chinese, Japanese and Korean into about one per character.
 */
export function estimateTokens(text: string): number {
  let tokens = 0
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index)
    if (code < 0x0300) tokens += 0.25
    else if (
      (code >= 0x3040 && code <= 0x30ff) ||
      (code >= 0x3400 && code <= 0x9fff) ||
      (code >= 0xac00 && code <= 0xd7af) ||
      (code >= 0xf900 && code <= 0xfaff)
    ) {
      tokens += 1
    } else tokens += 0.5
  }
  return Math.ceil(tokens)
}
