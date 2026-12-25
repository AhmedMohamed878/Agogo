# Agogo Digital Menu

Arabic/English menu for Agogo restaurant, opened from a table QR code.
A static site (React + Tailwind), with no backend.

## Requirements
- Python 3
- Node.js (`build.py` uses `npx`; the first build needs internet)

## Build
```bash
python3 build.py
```
Output goes to `dist/`. It is recreated on every build, so don't edit it by hand.

## Project structure
| Path | Content |
|---|---|
| `src/menu.js` | Categories, items, prices |
| `src/en.js` | English translations |
| `src/App.jsx` | UI, links, phone number, address |
| `images/` | Photos (the file name without extension is the image key) |
| `vendor/react.js` | Bundled React 19.2.8 |
| `build.py` | Build script, HTML template and CSS |

## Editing the menu
Item format in `src/menu.js`:

`[name, ingredients, prices, image, tag, sizes]`

- `prices`: a list, e.g. `[110, 140]`
- `image`: image key; `''` uses the category photo if there is one; `false` means no photo
- `tag`: optional label, e.g. `'سبايسي'`
- `sizes`: optional, overrides the category sizes

After adding or renaming an item, add the same Arabic name to `src/en.js`.
The "Picks" section in `App.jsx` also finds items by name, so update it if you rename one.

## Deployment
Upload the **contents** of `dist/` to any static host.
Keep the URL stable, because the printed QR code points to it.
