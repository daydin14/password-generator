# Dave's Password Generator

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![daisyUI](https://img.shields.io/badge/daisyUI-1ad1a5?style=for-the-badge&logo=daisyui&logoColor=white)](https://daisyui.com/)

Generate a cryptographically secure password, then split it into groups you can read and type back.

## Screenshots

<img src="./assets/images/web-view.png" alt="Password generator on a desktop, dark theme, with the password split into groups of four." width="720" />

<img src="./assets/images/mobile-view.png" alt="Password generator on a phone, with dash groups of four and a full-width copy button." width="360" />

## Features

- Passwords come from `crypto.getRandomValues`. Indexes are chosen with rejection sampling, so the result is not biased by a modulo remainder.
- Every selected character set contributes at least one character. The rest of the password is drawn from the combined set, then shuffled.
- Length is 4–64. Lowercase, uppercase, numbers, and symbols can be mixed. At least one set stays on.
- Optional dash groups of 3, 4, or 5. A short final group is kept when the length does not divide evenly.
- Strength meter based on the entropy of the current password.
- Copy puts the password on the clipboard exactly as it is shown, and the button confirms it.
- Light and dark themes. The first visit follows the system preference; the toggle remembers your choice.
- Controls are labeled, the strength meter exposes its value, and the layout works on a phone and a desktop.

## Length and dashes

**The length is the number of password characters. Dashes are not counted.**

Grouping only inserts `-` between groups. A length of 12 with groups of 4 is displayed as `abcd-efgh-ijkl`: 12 characters and 2 separators. Groups of 3 and 5 work the same way, and the last group is shorter when the length is not a multiple (a length of 10 with groups of 3 is `xxx-xxx-xxx-x`).

Copy copies that displayed text, dashes included. The hyphen is not part of the symbol set, so a dash on screen is always a group boundary.

Changing the group size reformats the current password immediately. Length and character sets apply the next time you generate.

## Setup

Requires Node.js 20 or newer.

```bash
cd app
npm install
npm run dev
```

Open [http://localhost:5173/password-generator/](http://localhost:5173/password-generator/). The dev server redirects `/` to that path so it matches the GitHub Pages project URL.

## Scripts

| Script            | What it does                |
| ----------------- | --------------------------- |
| `npm run dev`     | Start the Vite dev server   |
| `npm run build`   | Typecheck and build `dist/` |
| `npm run build:extension` | Typecheck and build the Chrome extension into `dist-extension/`, then zip it |
| `npm run preview` | Serve the production build  |
| `npm run lint`    | Run ESLint                  |
| `npm test`        | Run Vitest                  |

## Chrome extension

The extension is a compact password generator in Chrome’s side panel. Clicking the toolbar icon opens that panel. It uses the same generator as the website: length, character sets, dash groups, strength, and copy. **Open full app** goes to [https://daydin14.github.io/password-generator/](https://daydin14.github.io/password-generator/).

The extension does not include Google Tag Manager or any other remote script. The website keeps `GTM-52WZGK5D`. The only permission is `sidePanel`, so the toolbar icon can open the panel. Copy uses the browser clipboard from the panel page. Passwords are generated with `crypto.getRandomValues`. The extension page Content Security Policy is `script-src 'self'`.

### Load it unpacked

```bash
cd app
npm install
npm run build:extension
```

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked**.
4. Choose the `app/dist-extension` folder.
5. Click the toolbar icon. The generator opens in the side panel.

Reload the extension on `chrome://extensions` after each rebuild.

![Side panel with a generated password](docs/extension/panel-1280x800.png)

![Side panel scrolled to Generate and Open full app](docs/extension/panel-actions-1280x800.png)

### Releases

`npm run build:extension` writes `app/dist-extension/` and `app/password-generator-extension-<version>.zip`. The manifest version is copied from `app/package.json`.

Bump the version in `app/package.json` and merge that change to `master` to publish a release. [`.github/workflows/extension-release.yml`](.github/workflows/extension-release.yml) reads that version on every push to `master`, and when the workflow is started by hand on `master`. If the tag `v<version>` does not exist, it builds the extension, creates the tag, and publishes a GitHub Release with `password-generator-extension-<version>.zip`. If the tag already exists, the workflow does nothing. The first version is `1.0.0`, so merging this change publishes `v1.0.0`.

### Chrome Web Store

1. Register a [Chrome Web Store developer account](https://chrome.google.com/webstore/devconsole). There is a one-time registration fee.
2. Build the zip with `npm run build:extension`.
3. Upload `password-generator-extension-<version>.zip`. The zip has `manifest.json` at its root.
4. Listing notes: short description `Generate a secure password in Chrome's side panel. Passwords stay on your device.` Icon: `app/extension/icons/icon-128.png`. Screenshots are 1280×800 in [`docs/extension/`](docs/extension/). Category: Productivity.
5. Privacy: the extension does not collect or transmit user data. Generation and copy stay in the browser. It does not use analytics, and it does not request host permissions. The only permission is `sidePanel`. The website’s Google Tag Manager snippet is not part of the extension.

After the listing exists, set `chromeWebStoreUrl` in [`app/src/config/extension.ts`](app/src/config/extension.ts) so the website link points at the store instead of the releases page.

## GitHub Pages

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds `app/` with Vite and publishes `app/dist` on every push to `master`. The Vite `base` is `/password-generator/`.

Pull requests run lint, tests, and the production build in [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

One setting has to be changed before that workflow can replace the current site. Pages is still on the legacy `gh-pages` branch (`build_type: legacy`). In the repository:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.

After that, a push to `master` deploys the Vite build. The published URL stays [https://daydin14.github.io/password-generator/](https://daydin14.github.io/password-generator/).

## Project layout

```
app/
├── index.html
├── vite.config.ts          base path /password-generator/
├── src/lib/password.ts     generator, grouping, and strength
├── src/components/Generator.tsx
└── src/App.tsx             theme, header, and footer
.github/workflows/pages.yml
.github/workflows/ci.yml
```

React 19, Vite, TypeScript, Tailwind CSS 4, and daisyUI 5.
