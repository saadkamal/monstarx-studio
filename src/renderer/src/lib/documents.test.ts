import { strToU8, zipSync } from 'fflate'
import { describe, expect, it } from 'vitest'
import {
  DocumentError,
  decodeEntities,
  decodeText,
  estimateTokens,
  labelled,
  officeText,
  tidyText,
} from './documents'

const zip = (files: Record<string, string>) =>
  zipSync(Object.fromEntries(Object.entries(files).map(([name, text]) => [name, strToU8(text)])))

const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'

describe('text files', () => {
  it('reads UTF-8, UTF-16 and older Western text, and turns away binary data', () => {
    expect(decodeText(strToU8('Héllo, 世界'))).toBe('Héllo, 世界')
    expect(decodeText(new Uint8Array([0xef, 0xbb, 0xbf, 0x68, 0x69]))).toBe('hi')
    expect(decodeText(new Uint8Array([0xff, 0xfe, 0x68, 0x00, 0x69, 0x00]))).toBe('hi')
    expect(decodeText(new Uint8Array([0x63, 0x61, 0x66, 0xe9]))).toBe('café')
    expect(decodeText(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x00, 0x01]))).toBeNull()
  })
})

describe('Word documents', () => {
  it('keeps paragraphs, tabs, breaks and tables, and leaves out tab stops and repeats', () => {
    const document = `<?xml version="1.0" encoding="UTF-8"?>
      <w:document ${W}><w:body>
        <w:p><w:pPr><w:tabs><w:tab w:val="left" w:pos="720"/></w:tabs></w:pPr>
          <w:r><w:t>Name</w:t><w:tab/><w:t xml:space="preserve">Fish &amp; chips</w:t></w:r></w:p>
        <w:p><w:r><w:t>Line one</w:t><w:br/><w:t>line two</w:t></w:r></w:p>
        <w:tbl>
          <w:tr><w:tc><w:p><w:r><w:t>A1</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>B1</w:t></w:r></w:p></w:tc></w:tr>
          <w:tr><w:tc><w:p><w:r><w:t>A2</w:t></w:r></w:p></w:tc><w:tc><w:p/></w:tc></w:tr>
        </w:tbl>
        <w:p><mc:AlternateContent><mc:Choice><w:txbxContent><w:p><w:r><w:t>Boxed</w:t></w:r></w:p></w:txbxContent></mc:Choice>
          <mc:Fallback><w:txbxContent><w:p><w:r><w:t>Boxed</w:t></w:r></w:p></w:txbxContent></mc:Fallback></mc:AlternateContent></w:p>
        <w:p><w:r><w:instrText>PAGE</w:instrText><w:delText>gone</w:delText><w:t>End</w:t></w:r></w:p>
      </w:body></w:document>`
    expect(officeText(zip({ 'word/document.xml': document }), 'docx')).toBe(
      'Name\tFish & chips\nLine one\nline two\nA1 | B1\nA2\nBoxed\n\nEnd',
    )
  })

  it('says when a file is damaged or has no text', () => {
    expect(() => officeText(strToU8('not a zip'), 'docx')).toThrow(DocumentError)
    expect(() => officeText(zip({ 'other.xml': '<a/>' }), 'docx')).toThrow('unreadable')
    expect(() =>
      officeText(zip({ 'word/document.xml': `<w:document ${W}><w:body/></w:document>` }), 'docx'),
    ).toThrow('noText')
  })
})

describe('presentations and spreadsheets', () => {
  it('numbers slides in their order', () => {
    const slide = (text: string) =>
      `<p:sld><p:cSld><p:spTree><p:sp><p:txBody><a:p><a:r><a:t>${text}</a:t></a:r></a:p></p:txBody></p:sp></p:spTree></p:cSld></p:sld>`
    const deck = zip({
      'ppt/slides/slide10.xml': slide('Tenth'),
      'ppt/slides/slide2.xml': slide('Second'),
      'ppt/slides/slide1.xml': slide('First'),
      'ppt/notesSlides/notesSlide1.xml': slide('Notes are left out'),
    })
    expect(officeText(deck, 'pptx')).toBe(
      '[Slide 1]\nFirst\n\n[Slide 2]\nSecond\n\n[Slide 3]\nTenth',
    )
  })

  it('lays out each sheet by its cells, with shared strings, numbers and blanks', () => {
    const book = zip({
      'xl/workbook.xml':
        '<workbook><sheets><sheet name="Q1 &amp; Q2" sheetId="1" r:id="rId1"/><sheet name="Empty" sheetId="2" r:id="rId2"/></sheets></workbook>',
      'xl/_rels/workbook.xml.rels':
        '<Relationships><Relationship Id="rId1" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Target="/xl/worksheets/sheet2.xml"/></Relationships>',
      'xl/sharedStrings.xml':
        '<sst><si><t>Item</t></si><si><r><t>Pri</t></r><r><t>ce</t></r></si></sst>',
      'xl/worksheets/sheet1.xml': `<worksheet><sheetData>
        <row r="1"><c r="A1" t="s"><v>0</v></c><c r="C1" t="s"><v>1</v></c></row>
        <row r="2"/>
        <row r="3"><c r="A3" t="inlineStr"><is><t>Tea</t></is></c><c r="B3" t="b"><v>1</v></c><c r="C3"><f>2*2</f><v>4</v></c></row>
      </sheetData></worksheet>`,
      'xl/worksheets/sheet2.xml': '<worksheet><sheetData/></worksheet>',
    })
    expect(officeText(book, 'xlsx')).toBe('[Sheet: Q1 & Q2]\nItem\t\tPrice\nTea\tTRUE\t4')
  })

  it('reads OpenDocument text, with its spaces and line breaks', () => {
    const content = `<office:document-content><office:automatic-styles><style:style/></office:automatic-styles>
      <office:body><office:text>
        <text:h>Title</text:h>
        <text:p>One<text:s text:c="3"/>two<text:tab/>three<text:line-break/>four</text:p>
        <text:p>Spread
          over   lines</text:p>
      </office:text></office:body></office:document-content>`
    expect(officeText(zip({ 'content.xml': content }), 'odt')).toBe(
      'Title\nOne   two\tthree\nfour\nSpread over lines',
    )
  })
})

describe('text helpers', () => {
  it('labels pages only when there are several, skipping empty ones', () => {
    expect(labelled(['Only page'], 'Page')).toBe('Only page')
    expect(labelled(['One', '  ', 'Three'], 'Page')).toBe('[Page 1]\nOne\n\n[Page 3]\nThree')
  })

  it('tidies line ends and blank lines', () => {
    expect(tidyText('a  \r\nb\n\n\n\nc\t\n')).toBe('a\nb\n\nc')
    expect(decodeEntities('&lt;a&gt; &#169; &#x1F600; &bogus;')).toBe('<a> © 😀 &bogus;')
  })

  it('estimates tokens by script', () => {
    expect(estimateTokens('abcd'.repeat(25))).toBe(25)
    expect(estimateTokens('日本語')).toBe(3)
    expect(estimateTokens('Привет')).toBe(3)
  })
})
