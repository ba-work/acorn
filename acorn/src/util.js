const {hasOwnProperty, toString} = Object.prototype

export const hasOwn = Object.hasOwn || ((obj, propName) => (
  hasOwnProperty.call(obj, propName)
))

export const isArray = Array.isArray || ((obj) => (
  toString.call(obj) === "[object Array]"
))

const regexpCache = Object.create(null)

export function wordsRegexp(words) {
  return regexpCache[words] || (regexpCache[words] = new RegExp("^(?:" + words.replace(/ /g, "|") + ")$"))
}

// Set-based companion for the wordsRegexp() word-lists. Used on hot paths
// (e.g. checkLValSimple) where the input is always a single bare identifier
// name — a Set.has() lookup is ~5-10× faster than the equivalent
// `/^(?:word1|word2|...)$/.test(name)` because the regex engine still walks
// every alternative even when the input string is one or two characters.
const wordsSetCache = Object.create(null)

export function wordsSet(words) {
  if (wordsSetCache[words]) return wordsSetCache[words]
  const set = new Set(words.length ? words.split(" ") : [])
  wordsSetCache[words] = set
  return set
}

export function codePointToString(code) {
  // UTF-16 Decoding
  if (code <= 0xFFFF) return String.fromCharCode(code)
  code -= 0x10000
  return String.fromCharCode((code >> 10) + 0xD800, (code & 1023) + 0xDC00)
}

export const loneSurrogate = /[\uD800-\uDFFF]/u
