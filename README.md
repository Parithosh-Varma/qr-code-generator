# QR Code Generator

Turn any text, URL, or string into a scannable QR code — instantly, free, with no sign-up and no watermarks.

[![Angular 20](https://img.shields.io/badge/Angular%2020-DD0031?style=flat-square&logo=angular&logoColor=white&labelColor=111)](https://angular.dev/) [![Modern Minimal design](https://img.shields.io/badge/Design%20Modern%20Minimal-6366f1?style=flat-square&labelColor=111)](https://github.com/parithosh-varma/qr-code-generator) [![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white&labelColor=111)](https://www.netlify.com/) [![MIT](https://img.shields.io/badge/License%20MIT-3b82f6?style=flat-square&labelColor=111)](LICENSE)

<p align="center">
  <img src="https://avatars.githubusercontent.com/u/277201506?v=4&size=64" width="80" style="border-radius: 50%;" alt="QR Code Generator logo" />
</p>

🌐 **Live:** https://qr-code-generator-4.netlify.app
📂 **Source:** https://github.com/parithosh-varma/qr-code-generator

> This is the live demo of the tool: https://qr-code-generator-4.netlify.app

## Core Features

- **Instant generation** — any text or URL becomes a QR code in real time as you type
- **Customizable size** — slider from 128px to 1024px
- **Quiet-zone margin** — adjustable 0–10 cell margin for reliable scanning
- **Copy as PNG** — one click copies the image to your clipboard
- **Download** — save the QR code as a PNG file
- **Light/dark mode** — theme toggle with system preference detection and persistence
- **Ad supported** — free forever, funded by unobtrusive ads

## Tech Stack

- **Frontend:** Angular 20 (standalone components)
- **Styling:** Custom CSS with Modern Minimal design tokens (HSL variables, Indigo 500 accent)
- **QR rendering:** free public QR API (`api.qrserver.com`)
- **Hosting:** Netlify (SPA with `_redirects` fallback)
- **Monetization:** Google AdSense (`ca-pub-9710402411932807`)

## Getting Started

Prerequisites: Node.js 20+, npm.

```bash
git clone https://github.com/parithosh-varma/qr-code-generator.git
cd qr-code-generator
npm install
npm start          # dev server on http://localhost:4200
npm run build      # production build -> dist/qr-code-generator/browser
```

## Project Architecture

```
src/
├── app/
│   ├── ad-slot.ts         # Reusable AdSense slot component (leaderboard/square)
│   ├── ads-config.ts      # AD_CLIENT_ID wiring
│   ├── app.ts             # Shell: header, theme toggle, GitHub nav, footer
│   ├── app.html / app.css # Shell template + Modern Minimal styles
│   └── pages/
│       └── home.*         # The QR generator UI
├── environments/          # adClient + apiBase per environment
├── index.html             # AdSense + Google CMP consent scripts
└── main.ts
public/
├── ads.txt                # AdSense verification file
├── _redirects             # SPA fallback for Netlify
└── logo.png
```

## Contributing

Open an [issue](https://github.com/parithosh-varma/qr-code-generator/issues) for bugs or feature requests, or submit a pull request.

## License

[MIT](LICENSE)