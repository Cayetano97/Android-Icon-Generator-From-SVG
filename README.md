# Android Icon Generator

A high-performance web utility designed for Android developers to automate the generation of complete launcher icon sets from a single SVG source. Engineered for precision and standards compliance, this tool streamlines the creation of both standard and adaptive icon architectures.

## Technical Architecture

The application is built on a modern, typed ecosystem ensuring speed and reliability:

| Component         | Version    | Role                                      |
| :---------------- | :--------- | :---------------------------------------- |
| **Vite**          | `^7.3.2`   | Build tool and development server         |
| **React**         | `^18.3.1`  | View layer for reactive UI                |
| **React DOM**     | `^18.3.1`  | DOM rendering for React components        |
| **TypeScript**    | `^5.9.3`   | Type safety and technical scalability     |
| **Tailwind CSS**  | `^3.4.19`  | Utility-first styling engine              |
| **Framer Motion** | `^12.38.0` | Animation framework for state transitions |
| **Lucide React**  | `^1.14.0`  | Vector icon library                       |
| **JSZip**         | `^3.10.1`  | Client-side archive generation            |
| **file-saver**    | `^2.0.5`   | Browser-based file persistence            |
| **clsx**          | `^2.1.1`   | CSS class name utility                    |
| **tailwind-merge**| `^3.5.0`   | Tailwind CSS class merging                |
| **tailwindcss-animate** | `^1.0.7` | Tailwind CSS animation plugin          |

## Engineering Features

- **Standardized Scaling**: Automatically derives all Android density buckets: `mdpi`, `hdpi`, `xhdpi`, `xxhdpi`, and `xxxhdpi`.
- **Adaptive Layering**: Specifically decomposes SVGs for the Android Adaptive Icon foreground specification.
- **Automated Directory Mesh**: Generates a ZIP archive mirroring the official Android `res/mipmap` directory structure.
- **DPI-Aware Previews**: Real-world scale visualization of resulting assets.
- **Zero-Latency Processing**: All transformations occur client-side using the Canvas API; no data leaves the browser.
- **Technical Naming**: Individual asset downloads follow strict technical naming conventions (`[file]_[type]_[density].png`).

## Deployment and Setup

### System Requirements

- **Node.js**: v18.x LTS or higher
- **npm**: v9.x or higher

### Installation Workflow

```bash
# 1. Clone the technical repository
git clone https://github.com/Cayetano97/Android-Icon-Generator-From-SVG.git

# 2. Enter workspace
cd Android-Icon-Generator-From-SVG

# 3. Synchronize dependencies
npm install
```

### Build Pipeline

- **Development**: `npm run dev` (Hot Module Replacement enabled)
- **Production**: `npm run build` (Optimized tree-shaken bundle)

## Operational Guide

1. **Source Input**: Deploy your vector SVG into the dropzone.
2. **Technical Review**: Validate scaling across the density matrix.
3. **Bulk Export**: Execute "Download All" for the structured resource package.
4. **Integration**: Extract the resulting hierarchy directly into `app/src/main/res/`.

## Quality Assurance

- **Zero External Dependencies**: No tracking or third-party analytics.
- **SVG Standards**: Fully supports SVG 1.1 and 2.0 specifications.
