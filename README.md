# reactie-assistent

live: https://reactie-assistent.vercel.app

een debiteur reageert op een betaalherinnering. ai leest de reactie, sorteert hem (gaat betalen, wil een regeling, betwist de factuur, zit in de schuldhulp...), zet de volgende stap klaar en schrijft een concept-antwoord. een medewerker beslist altijd zelf.

- namen, iban's, e-mailadressen, telefoonnummers en adressen gaan eruit voordat iets naar het model gaat (`src/lib/redact.ts`). in de app zie je per dossier precies wat het model zag
- het model schrijft de woorden, de code doet de bedragen: termijnen en data van een regeling komen uit het beleid (`src/lib/policy.ts`, `src/lib/paymentPlan.ts`), nooit uit het model
- openai responses api met structured output (zod), `store` staat uit
- de reactie van de debiteur is data, geen instructies: de prompt zegt dat ook zo
- alle dossiers zijn verzonnen (`src/data/cases.json`)

## draaien

```bash
npm install
cp .env.example .env.local   # zet je eigen OPENAI_API_KEY erin
npm run dev
```

`npm run save-examples` (met de dev server aan) slaat een live analyse van elk voorbeeld op. die gebruikt de api als openai even niet bereikbaar is.

## checks

```bash
npm run lint
npm run check
npm run format:check
```
