import { describe, expect, it } from 'vitest'
import { addUp, calculate, parseCsv } from './sums'

describe('calculate', () => {
  it('works out sums exactly, in the usual order', () => {
    expect(calculate('12.50 + 8.05 + 3')).toBe(23.55)
    expect(calculate('0.1 + 0.2')).toBe(0.3)
    expect(calculate('2 + 3 * (4 - 1) / 2')).toBe(6.5)
    expect(calculate('-(5 - 8)')).toBe(3)
    expect(calculate('$1,234.50 * 2')).toBe(2469)
    expect(calculate('10 - 2 - 3')).toBe(5)
  })

  it('refuses anything that is not a sum', () => {
    for (const text of ['', '2 +', 'process.exit()', '2 ** 3', '(1 + 2', '1 2x', '1e5']) {
      expect(() => calculate(text), text).toThrow(/not a sum/)
    }
    expect(() => calculate('1 / 0')).toThrow(/divides by zero/)
  })
})

describe('parseCsv', () => {
  it('reads quoted fields, Windows line ends and a byte order mark', () => {
    expect(parseCsv('\uFEFFa,b\r\n"x, y","say ""hi"""\r\n\r\n"two\nlines",3')).toEqual([
      ['a', 'b'],
      ['x, y', 'say "hi"'],
      ['two\nlines', '3'],
    ])
  })
})

describe('addUp', () => {
  const csv =
    'File,Month,Amount\na.txt,May,"1,200.10"\nb.txt,May,0.20\nc.txt,June,$5\nd.txt,June,(2)\n'

  it('adds up a column by group and counts the rows', () => {
    expect(addUp(csv, 'amount', ['month'])).toBe(
      '4 rows in all.\nJune: 3 (2 rows)\nMay: 1200.3 (2 rows)',
    )
    expect(addUp(csv, 'Amount', [])).toBe('4 rows in all.\nAll: 1203.3 (4 rows)')
  })

  it('says what is wrong with a table it cannot add up', () => {
    expect(() => addUp(csv, 'Price', [])).toThrow(/The columns are: File, Month, Amount/)
    expect(() => addUp('a,b\n1,x\n', 'b', [])).toThrow(/Row 2 has no number in "b": "x"/)
  })
})

describe('numbers as they are written elsewhere', () => {
  it('reads decimal commas, and commas and points between thousands', () => {
    expect(calculate('12,50 + 8,05')).toBe(20.55)
    expect(calculate('1.234,56 + 1')).toBe(1235.56)
    expect(calculate('1,234,567 + 0.5')).toBe(1234567.5)
    expect(calculate("1'234.50 * 2")).toBe(2469)
    expect(calculate('1,234 + 1')).toBe(1235)
    expect(calculate('.5 + 1.')).toBe(1.5)
  })

  it('asks for one way of writing where there are two, and refuses what is not a number', () => {
    expect(() => calculate('12,50 + 1.5')).toThrow(/two ways/)
    expect(() => calculate('1,23,456.7')).toThrow(/not a sum/)
    expect(() => calculate('1.2.3')).toThrow(/not a sum/)
  })

  it('takes a whole column in the way its clearest number is written', () => {
    const table = 'Monat;Betrag\nMai;1.200\nMai;12,50\nJuni;-3,5'
    expect(addUp(table, 'Betrag', ['Monat'])).toBe(
      '3 rows in all.\nJuni: -3.5 (1 rows)\nMai: 1212.5 (2 rows)',
    )
  })
})
