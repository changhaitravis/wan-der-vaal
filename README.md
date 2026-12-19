# wan-der-vaal

An Information Systems and Resources launcher Desktop App powered by Electron and Angular-Material.

## Prerequisites

- Node.js and npm
- Bower (`npm install -g bower`) and Grunt CLI (`npm install -g grunt-cli`) for the legacy AngularJS/Grunt build
- Electron installed locally or globally to run as a desktop app

## Setup

```bash
npm install
bower install
```

## Build & Development

- Run `grunt` to build the project.
- Run `grunt serve:electron` for preview.
- To run in Electron manually, run `grunt build`, then `cd dist && electron .`.

## Configuration (`app/data.json`)

The launcher reads system entries from `app/data.json`. Each entry is an object supporting fields such as:

- `Name`, `Description`, `OwnedBy` (`{ "Name": "..." }`)
- `front_end`, `back_end`, `data_store`, `keywords` (used for filtering and icon matching)
- `UserGroups` (array of strings)
- `Url` (`{ "protocol": "https", "Prod": "example.com" }` or a URL string)
- `Documentation` (`{ "protocol": "https", "url": "docs.example.com" }` or a URL string)
- `SubSystems` (map of subsystem names to `{ "Description": "...", "Url": ... }`)
- `defunct` (boolean; hidden by default unless **Show All Information Systems** is toggled on)

## Testing

Run `grunt test` (or `npm test`) to execute the Karma/Jasmine unit tests.
