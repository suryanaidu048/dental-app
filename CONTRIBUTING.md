# Contributing to Lohitha Dental

Thanks for helping out. This is a small project, so the process is intentionally light.

## Getting started

```bash
npm install
npm start        # dev server at http://localhost:4200
```

## How to contribute

1. Fork the repo and create a branch from `master` (`git checkout -b fix/short-description`).
2. Make focused changes — one thing per branch/PR.
3. Keep the design system intact: Ice `#B8D5E6`, Navy `#0F1E3C`, Coral `#E8544A`, Newsreader font.
4. Keep prices in ₹ and the clinic single-doctor (Dr Lohitha Balla) unless the change is explicitly about that.
5. Run a build before opening a PR: `npm run build`.
6. Open a pull request against `master` with a short description of what changed and why.

## What not to do

- Do not commit real API keys or secrets. Use `.env` (see `.env.example`); `.env` is gitignored.
- Do not add stock photos of people — use `public/placeholder.svg` until real clinic photos are available.
- Do not claim a feature in the README that is not in the code.

## Questions

Open an issue on GitHub describing the problem or idea.
