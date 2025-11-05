# Parcel Starter

A starter template using Parcel 2 with SCSS, PostHTML includes, and custom asset naming.

## Features

- ✨ Parcel 2 bundler
- 🎨 SCSS support
- 📦 PostHTML includes for reusable layouts
- 🖼️ Images without hashing or optimization
- 📝 Clean asset names (no hashes for JS/CSS)
- 🚀 Fast development server

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

This will start the development server at `http://localhost:1234`

### Build

```bash
npm run build
```

Build output will be in the `dist/` folder.

## Project Structure

```
src/
  ├── img/          # Images (copied as-is, no optimization)
  ├── js/           # JavaScript files
  ├── partials/     # HTML partials for includes
  ├── scss/         # SCSS stylesheets
  └── index.html    # Main HTML file
```

## Configuration

- `.parcelrc` - Parcel configuration
- `posthtml.config.js` - PostHTML includes configuration
- `parcel-namer-plugin.js` - Custom namer for asset files (removes hashing)

## License

ISC

# parcel-starter
