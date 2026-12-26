/** Exact arithmetic for the agent. Models are poor at adding up long lists by themselves. */

/**
 * How numbers are written: `1,234.56`, or as in much of Europe `1.234,56`.
 * Null when they could be either, which is then read as the first.
 */
type Style = 'point' | 'comma' | null

function styleOf(number: string): Style {
  const last = Math.max(number.lastIndexOf('.'), number.lastIndexOf(','))
  if (last === -1) return null
  const mark = number[last] === ',' ? 'comma' : 'point'
  const [other, own] = mark === 'comma' ? ['.', ','] : [',', '.']
  if (number.includes(other)) return mark // the last of two kinds is the decimal one
  const count = number.split(own).length - 1
  // `1,234,567` can only be thousands, and `1,234` may be.
  if (count > 1) return mark === 'comma' ? 'point' : 'comma'
  return number.length - last - 1 === 3 && last <= 3 && last > 0 ? null : mark
}

/** The style a list of numbers is in. Throws when they are in both. */
function commonStyle(numbers: string[]): Style {
  const styles = new Set(numbers.map(styleOf).filter((style) => style !== null))
  if (styles.size > 1) {
    const example = (style: Style) => numbers.find((number) => styleOf(number) === style)
    throw new Error(
      `The numbers are written in two ways, "${example('point')}" and "${example('comma')}". Write them all with a decimal point.`,
    )
  }
  return [...styles][0] ?? null
}

/** The value of a number in that style, or null when it is not one. */
function toNumber(number: string, style: Style): number | null {
  const [decimal, thousands] = style === 'comma' ? [',', '.'] : ['.', ',']
  const [whole = '', fraction, ...more] = number.split(decimal)
  const groups = whole.split(thousands)
  const fits =
    more.length === 0 &&
    (groups.length === 1 ||
      (/^\d{1,3}$/.test(groups[0] ?? '') &&
        groups.slice(1).every((group) => /^\d{3}$/.test(group)))) &&
    /^\d*$/.test(groups.join('')) &&
    /^\d*$/.test(fraction ?? '') &&
    `${whole}${fraction ?? ''}` !== ''
  return fits ? Number(`${groups.join('') || '0'}.${fraction || '0'}`) : null
}

const NUMBER = /\d[\d.,]*|[.,]\d+/

/** Works out an expression of numbers, `+ - * /` and brackets. Throws when it is anything else. */
export function calculate(expression: string): number {
  const text = expression.replace(/[$€£¥'’\s]/g, '')
  const style = commonStyle(text.match(new RegExp(NUMBER, 'g')) ?? [])
  let at = 0
  const fail = (): never => {
    throw new Error(`"${expression}" is not a sum of numbers, + - * / and brackets.`)
  }
  const value = (): number => {
    if (text[at] === '-') {
      at += 1
      return -value()
    }
    if (text[at] === '+') {
      at += 1
      return value()
    }
    if (text[at] === '(') {
      at += 1
      const inner = sum()
      if (text[at] !== ')') fail()
      at += 1
      return inner
    }
    const found = NUMBER.exec(text.slice(at))
    const number = found?.index === 0 ? toNumber(found[0], style) : null
    if (!found || number === null) return fail()
    at += found[0].length
    return number
  }
  const product = (): number => {
    let result = value()
    while (text[at] === '*' || text[at] === '/') {
      const divide = text[at] === '/'
      at += 1
      const next = value()
      if (divide && next === 0) throw new Error(`"${expression}" divides by zero.`)
      result = divide ? result / next : result * next
    }
    return result
  }
  const sum = (): number => {
    let result = product()
    while (text[at] === '+' || text[at] === '-') {
      const subtract = text[at] === '-'
      at += 1
      const next = product()
      result = subtract ? result - next : result + next
    }
    return result
  }
  const result = sum()
  if (at !== text.length) fail()
  // Binary fractions leave a trail, such as 0.1 + 0.2 = 0.30000000000000004.
  return Number(result.toFixed(8))
}

/**
 * The rows of a CSV file, with commas, semicolons or tabs between the fields.
 * Quoted fields may hold those, quotes and new lines.
 */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let quoted = false
  const body = text.replace(/^\uFEFF/, '')
  const head = body.slice(0, body.search(/[\r\n]|$/)).replace(/"[^"]*"/g, '')
  const count = (mark: string) => head.split(mark).length
  const between = [',', ';', '\t'].reduce((best, mark) => (count(mark) > count(best) ? mark : best))
  for (let at = 0; at < body.length; at += 1) {
    const char = body[at]
    if (quoted) {
      if (char === '"' && body[at + 1] === '"') {
        field += '"'
        at += 1
      } else if (char === '"') {
        quoted = false
      } else {
        field += char
      }
    } else if (char === '"') {
      quoted = true
    } else if (char === between) {
      row.push(field)
      field = ''
    } else if (char === '\n') {
      rows.push([...row, field])
      row = []
      field = ''
    } else if (char !== '\r') {
      field += char
    }
  }
  if (field !== '' || row.length > 0) rows.push([...row, field])
  return rows
    .map((cells) => cells.map((cell) => cell.trim()))
    .filter((cells) => cells.some((cell) => cell !== ''))
}

/** Adds up a column of a CSV file, for each group of rows, and says how many rows each has. */
export function addUp(csv: string, column: string, groupBy: string[]): string {
  const [head = [], ...rows] = parseCsv(csv)
  const find = (name: string) => {
    const index = head.findIndex((cell) => cell.toLowerCase() === name.trim().toLowerCase())
    if (index === -1) {
      throw new Error(`There is no column "${name}". The columns are: ${head.join(', ')}.`)
    }
    return index
  }
  const amount = find(column)
  const groups = groupBy.map(find)
  const totals = new Map<string, { rows: number; total: number }>()
  // Brackets around an amount are a minus in accounts.
  const amounts = rows.map((row) =>
    (row[amount] ?? '').replace(/[$€£¥'’\s]/g, '').replace(/^\((.+)\)$/, '-$1'),
  )
  const style = commonStyle(amounts.map((text) => text.replace(/^[-+]/, '')))
  rows.forEach((row, index) => {
    const text = amounts[index] ?? ''
    const size = toNumber(text.replace(/^[-+]/, ''), style)
    if (size === null) {
      throw new Error(`Row ${index + 2} has no number in "${column}": "${row[amount] ?? ''}".`)
    }
    const number = text.startsWith('-') ? -size : size
    const key = groups.map((at) => row[at] ?? '').join(', ') || 'All'
    const group = totals.get(key) ?? { rows: 0, total: 0 }
    group.rows += 1
    group.total += number
    totals.set(key, group)
  })
  const exact = (number: number) => String(Number(number.toFixed(8)))
  const lines = [...totals]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, group]) => `${key}: ${exact(group.total)} (${group.rows} rows)`)
  return `${rows.length} rows in all.\n${lines.join('\n')}`
}
