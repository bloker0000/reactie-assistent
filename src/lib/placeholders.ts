// the model only ever reads and writes these, the real values go in after it answered
export const PLACEHOLDERS = {
  name: '[NAAM]',
  email: '[EMAIL]',
  iban: '[IBAN]',
  phone: '[TELEFOON]',
  postcode: '[POSTCODE]',
  address: '[ADRES]',
  invoiceNumber: '[FACTUURNUMMER]',
  amount: '[BEDRAG]',
  paymentLink: '[BETAALLINK]',
  creditor: '[SCHULDEISER]',
  termCount: '[TERMIJNEN]',
  termAmount: '[TERMIJNBEDRAG]',
} as const
