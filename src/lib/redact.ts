import { PLACEHOLDERS } from './placeholders'

export type RedactionKind = 'email' | 'iban' | 'phone' | 'postcode' | 'address' | 'name'

export type Redaction = {
  kind: RedactionKind
  placeholder: string
  original: string
}

type RedactionRule = {
  kind: RedactionKind
  pattern: RegExp
}

const STREET_ENDINGS = 'straat|laan|weg|plein|singel|kade|gracht|dijk|hof|dreef|steeg|pad|park'

// emails and ibans go first, the phone rule would otherwise take the digits out of them
const RULES: RedactionRule[] = [
  { kind: 'email', pattern: /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g },
  { kind: 'iban', pattern: /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}(?: ?[A-Z0-9]{1,3})?\b/g },
  { kind: 'phone', pattern: /(?:\+31|\b0)(?:[ -]?\d){9}\b/g },
  { kind: 'postcode', pattern: /\b\d{4} ?[A-Z]{2}\b/g },
  { kind: 'address', pattern: new RegExp(`\\b[A-Z][a-z]+(?:${STREET_ENDINGS}) \\d+[a-z]?\\b`, 'g') },
]

// on their own these say nothing about who it is, and they would hit every "de" in the text
const NAME_PARTICLES = new Set(['van', 'de', 'der', 'den', 'het', 'ter', 'ten', 'te'])

export function redactMessage(message: string, debtorName: string) {
  const rules = [...RULES, { kind: 'name' as const, pattern: buildNamePattern(debtorName) }]
  const redactions = new Map<string, Redaction>()
  let text = message
  for (const rule of rules) {
    const placeholder = PLACEHOLDERS[rule.kind]
    text = text.replace(rule.pattern, (match) => {
      redactions.set(`${rule.kind}:${match}`, { kind: rule.kind, placeholder, original: match })
      return placeholder
    })
  }
  return { text, redactions: [...redactions.values()] }
}

function buildNamePattern(fullName: string) {
  const parts = fullName.split(/\s+/).filter(isNamePart)
  const options = [fullName, ...parts].map(escapeForRegExp)
  // lookarounds instead of \b, because \b does not see letters like é as part of a word
  return new RegExp(`(?<!\\p{L})(?:${options.join('|')})(?!\\p{L})`, 'giu')
}

function isNamePart(part: string) {
  return /^[\p{L}'-]{2,}$/u.test(part) && !NAME_PARTICLES.has(part.toLowerCase())
}

function escapeForRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
