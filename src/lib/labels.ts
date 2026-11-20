import type { Category, Priority } from './analysis'
import type { DebtorType } from './cases'
import type { RedactionKind } from './redact'

export const CATEGORY_LABELS: Record<Category, string> = {
  will_pay: 'Gaat betalen',
  already_paid: 'Zegt dat het al betaald is',
  payment_plan: 'Wil een betalingsregeling',
  dispute: 'Betwist de factuur',
  financial_trouble: 'Geldproblemen of schuldhulp',
  question: 'Heeft een vraag',
  other: 'Iets anders',
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: 'Hoog',
  normal: 'Normaal',
  low: 'Laag',
}

export const DEBTOR_TYPE_LABELS: Record<DebtorType, string> = {
  consumer: 'Particulier',
  business: 'Zakelijk',
}

// lowercase so they also read well inside a sentence, a table capitalises them with css
export const REDACTION_LABELS: Record<RedactionKind, string> = {
  name: 'naam',
  email: 'e-mailadres',
  iban: 'IBAN',
  phone: 'telefoonnummer',
  postcode: 'postcode',
  address: 'adres',
}
