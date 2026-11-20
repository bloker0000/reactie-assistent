<div align="center">

<img src="src/app/icon.svg" width="72" alt="" />

# Reactie-assistent

AI leest de reactie van een debiteur en zet de volgende stap klaar. Een medewerker beslist.

[![live](https://img.shields.io/badge/live-reactie--assistent.vercel.app-1f5f4a?style=flat-square)](https://reactie-assistent.vercel.app)
![versie](https://img.shields.io/github/package-json/v/bloker0000/reactie-assistent?label=versie&style=flat-square)
![bijgewerkt](https://img.shields.io/github/last-commit/bloker0000/reactie-assistent?label=bijgewerkt&style=flat-square)

![Next.js 16](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white&style=flat-square)
![React 19](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb&style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white&style=flat-square)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-0b1120?logo=tailwindcss&logoColor=38bdf8&style=flat-square)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white&style=flat-square)

[Live demo](https://reactie-assistent.vercel.app) | [Hoe het werkt](#hoe-het-werkt) | [Lokaal draaien](#lokaal-draaien)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png" />
  <img src="docs/screenshot-light.png" alt="Een dossier met de reactie van de debiteur en de analyse eronder" />
</picture>

</div>

## Hoe het werkt

- Namen, IBAN's, e-mailadressen, telefoonnummers en adressen gaan eruit voordat iets naar het model gaat. In de app zie je precies wat het model zag.
- Het model schrijft de tekst, de code rekent de regeling uit binnen het beleid.
- De reactie van de debiteur is data, geen instructie aan het model.
- Model: gpt-5.4-mini via de OpenAI API. Alle dossiers zijn verzonnen.

## Lokaal draaien

```bash
npm install
cp .env.example .env.local   # je eigen OPENAI_API_KEY
npm run dev
```
