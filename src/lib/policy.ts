// the creditors own rules: the model may ask for a plan, the plan itself never goes outside these
export const COLLECTION_POLICY = {
  maxTerms: 6,
  minTermCents: 2500,
  firstTermAfterDays: 7,
} as const
