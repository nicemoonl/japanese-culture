# Japanese Culture - Vue 3 Project

A modern Vue 3 application built with TypeScript and TailwindCSS, showcasing Japanese cultural elements.

## 🚀 Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe JavaScript
- **TailwindCSS** - Utility-first CSS framework
- **Naive UI** - Vue 3 component library with TypeScript support
- **Vite** - Fast build tool and dev server
- **Vue Router** - Official router for Vue.js

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 🛠️ Development

- **Type checking**: `npm run type-check`
- **Dev server**: Runs on `http://localhost:3000`
- **Hot reload**: Enabled for all Vue, TypeScript, and CSS changes

## 📁 Project Structure

```
src/
├── components/          # Vue components
│   ├── Home.vue        # Home page component
│   └── About.vue       # About page component
├── main.ts             # Application entry point
├── App.vue             # Root component
├── style.css           # Global styles with Tailwind
└── vite-env.d.ts       # TypeScript environment declarations
```

## 🎨 Features

- Responsive design with TailwindCSS
- TypeScript for type safety
- Vue 3 Composition API
- Vue Router for navigation
- Naive UI components with dark/light theme support
- Interactive components showcasing Japanese culture
- Modern development setup with Vite
- Modal dialogs for detailed content exploration

## 🌸 Cultural Elements Showcased

- **百人一首 (Hyakunin Isshu)** - Complete collection of 100 famous Japanese poems with gallery view
- Tea Ceremony (Chado)
- Origami (Paper Folding)
- Cherry Blossoms (Sakura)
- Martial Arts (Budo)
- Calligraphy (Shodo)
- Traditional Architecture

## 📖 Poems Page Features

- **Gallery View**: Display all 100 poem cards in a responsive grid
- **List View**: Alternative view with detailed information
- **Search & Filter**: Find poems by number, poet name, or content
- **Modal Details**: Click any poem to view full details including:
  - Original Japanese text
  - Romanization (Romaji)
  - English translation
  - Poet information and historical era
- **Navigation**: Browse through poems with Previous/Next buttons
- **Responsive Design**: Works perfectly on desktop and mobile devices

## 🖼️ Image Setup

Place your 100 poem card images in the `public/poems/` directory with the naming convention:
- `poem-001.jpg` through `poem-100.jpg`
- The system will automatically fallback to a placeholder if images are missing
