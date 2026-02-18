# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# 🚀 Smart Blog Editor

A production-ready Notion-style rich text editor built using **React, Lexical, Zustand, and Tailwind CSS**.

This project demonstrates system architecture understanding, state management, structured content editing, and intelligent auto-save logic.

---

# 🛠 Tech Stack

### Frontend
- React.js
- Lexical (Rich Text Framework)
- Zustand (Global State Management)
- Tailwind CSS (UI Styling)

### Planned Backend
- Python (FastAPI / Flask)
- SQLite / MongoDB

---

# ✨ Features

## 📝 Rich Text Editing
- Bold / Italic
- Headings (H1)
- Bullet & Numbered Lists
- Tables (Insert + Editable Cells)
- Mathematical Expressions (KaTeX)
- Image Upload (File & URL)

---

## 🧠 Intelligent Auto-Save (Debounce)

The editor implements a **custom debounce algorithm** to prevent API spamming.

### How It Works:
- Every editor change clears previous timeout.
- A new timeout (2 seconds) is set.
- If user stops typing for 2 seconds → save is triggered.
- Prevents excessive API calls.

Example logic:

```js
if (saveTimeout.current) {
  clearTimeout(saveTimeout.current);
}

saveTimeout.current = setTimeout(() => {
  localStorage.setItem("editorContent", json);
}, 2000);
# Smart Blog Editor

## Tech Stack
- React + Lexical
- Zustand
- Tailwind CSS
- FastAPI
- LocalStorage Persistence

## Features
- Rich Text Editing
- Tables
- Math Expressions
- Image Upload
- JSON + PDF Export
- Auto Save with Debounce
- Word Counter

## Auto Save Logic
Auto-save uses a debounce mechanism with useRef.
The editor waits 1.5 seconds after user stops typing before saving.
This prevents API spamming.

## Database Design
Content is stored as serialized Lexical JSON.
This allows perfect state restoration without data loss.
