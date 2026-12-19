# wan-der-vaal
An Information Systems and Resources launcher desktop app powered by Electron and React.

## Stack

React 19 + Vite 6 + Electron (modern port of the original 2016 AngularJS/bower/grunt
scaffold — the legacy `app/`, `Gruntfile.js`, `bower.json`, and `test/` files are kept
for reference but are no longer used by the build).

## Build & development

```bash
npm install        # install dependencies
npm run dev        # start Vite dev server + Electron with live reload
npm run build      # production build into dist/
npx electron .     # run the production build (equivalent to the old `cd dist && electron .`)
```

On a headless machine (or when running as root), Electron needs a virtual display
and `--no-sandbox`:

```bash
xvfb-run -a npx electron --no-sandbox .
```

## Bundled images

Copy the binary icon files from `app/images/` (`access.png`, `infosphere.jpg`, `yeoman.png`)
into `public/images/` after checkout so cards display custom images; otherwise cards fall back
to Font Awesome icons automatically.

## Testing

```bash
npm test           # vitest unit tests (icon mapping + data.json integrity)
```

The old karma/jasmine/PhantomJS suite cannot run on modern Node and is retired.

## Data schema (`src/data.json`)

The launcher reads system entries from `src/data.json` (copied from `app/data.json`).
Each entry supports fields such as:

- `Name`, `Description`, `OwnedBy` (`{ "Name": "..." }`)
- `front_end`, `back_end`, `data_store`, `keywords` (filtering and icon matching)
- `UserGroups` (array of strings)
- `Url` (`{ "protocol": "https", "Prod": "example.com" }` or a URL string)
- `Documentation` (`{ "protocol": "https", "url": "docs.example.com" }` or a URL string — wires the **Help** button)
- `SubSystems` (map of subsystem names to `{ "Description": "...", "Url": ... }`)
- `defunct` (boolean; hidden unless **Show all information systems** is toggled on)

## Layout

- `electron/main.js` — Electron main process (window, external-link handling)
- `electron/preload.js` — secure preload bridge (`window.electronAPI.openExternal`)
- `src/` — React renderer (`App.jsx`, `icons.js`, `styles.css`, `data.json`)
- `public/images/` — bundled system icons
- `dist/` — production build output (git-ignored)
