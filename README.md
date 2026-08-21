# devicon-mithril

[Devicon](https://github.com/devicons/devicon) SVG icons as [Mithril.js](https://mithril.js.org/) components. Based on the same build approach as [lucide-mithril](https://github.com/carlos-sweb/lucide-mithril).

## Install

```bash
bun add devicon-mithril
# or
npm install devicon-mithril
```

## Usage

Each component corresponds to a devicon name + variant, prefixed with `Dev` and converted to PascalCase.

```js
import m from 'mithril'
import { DevJavascriptOriginal, DevReactOriginal, DevVuejsOriginal } from 'devicon-mithril'

// Basic usage — renders at the default 128×128 size
m(DevJavascriptOriginal)

// Custom size (icons are square)
m(DevReactOriginal, { size: 64 })

// Any additional SVG attributes are passed through
m(DevVuejsOriginal, { size: 48, class: 'my-icon' })
```

### Component naming

| Devicon name                  | Component name                    |
|-------------------------------|-----------------------------------|
| `javascript-original`         | `DevJavascriptOriginal`           |
| `javascript-plain`            | `DevJavascriptPlain`              |
| `react-original`              | `DevReactOriginal`                |
| `react-original-wordmark`     | `DevReactOriginalWordmark`        |
| `vuejs-original`              | `DevVuejsOriginal`                |
| `adonisjs-original-wordmark`  | `DevAdonisjsOriginalWordmark`     |

All 1877 icons from devicon are available (578 technologies × multiple variants).

### Variants

| Variant             | Description                          |
|---------------------|--------------------------------------|
| `original`          | Full-color original icon             |
| `plain`             | Simplified/monochrome version        |
| `line`              | Line/outline version                 |
| `original-wordmark` | Original icon with technology name   |
| `plain-wordmark`    | Plain icon with technology name      |
| `line-wordmark`     | Line icon with technology name       |

## Build

To regenerate the components from the latest version of devicon:

1. Clone devicon into `~/devicon-source`:
   ```bash
   git clone --depth=1 https://github.com/devicons/devicon.git ~/devicon-source
   ```

2. Run the build:
   ```bash
   bun run build
   ```

This will:
1. Read all SVGs from `~/devicon-source/icons/`
2. Generate one component file per icon under `icons/`
3. Write the `index.js` entry point and `index.d.ts` TypeScript declarations

## Project structure

```
devicon-mithril/
├── build/
│   └── build.js          # Build script
├── icons/                # Generated icon components (1877 files)
│   ├── DevJavascriptOriginal.js
│   ├── DevReactOriginal.js
│   └── ...
├── test/
│   └── index.html        # Usage example
├── default_attrs.js      # Default SVG attributes (size, viewBox)
├── default_attrs.d.ts    # TypeScript types for default_attrs
├── index.js              # Generated entry point (all exports)
└── index.d.ts            # Generated TypeScript declarations
```

## License

MIT — icon SVG data is sourced from [devicon](https://github.com/devicons/devicon) (MIT).
