# Todo List on Next.js

This project is a simple yet fully‑functional **todo list** built with [Next.js](https://nextjs.org/), [React](https://react.dev/) and TypeScript. It demonstrates clean code practices, component composition and state management with a reducer and custom hook. Tasks can be added, toggled as complete/incomplete, edited in place and deleted. Data is persisted in the browser via `localStorage`, so your tasks remain after a refresh.

From a styling perspective, the app uses **Tailwind CSS** for rapid and consistent UI development. Instead of bespoke CSS files, Tailwind utility classes are applied directly in the JSX.

## Features

* **Add tasks** – type into the input and press **Add** or hit Enter.
* **Toggle completion** – check off tasks to mark them as done; unchecked tasks remain pending.
* **Edit in place** – double click the text of a task to edit; press Enter or blur the input to save, or Escape to cancel.
* **Delete** – remove tasks individually using the × button.
* **Persisted state** – tasks are stored in the browser’s local storage, so they persist between sessions.
* **Responsive and accessible** – semantic HTML elements and ARIA attributes are used where appropriate.
* **Animated** – task items smoothly fade and slide into place when added or removed thanks to [Framer Motion](https://www.framer.com/motion/).

## Getting started

### Prerequisites

To run this project locally you will need:

* **Node.js** v18 or later (the project was developed using Node.js v22, but any recent LTS version should work).
* **npm** (shipped with Node.js) or **yarn** if you prefer.

### Installation and running

1. **Clone or download** this repository to your local machine.
2. Navigate into the project directory:

   ```bash
   cd To-Do List Project
   ```

3. **Install dependencies**. The following command will download and install `next`, `react`, `react-dom` and the TypeScript type definitions:

   ```bash
   npm install
   ```

   If you prefer yarn:

   ```bash
   yarn install
   ```

   > **Note on Tailwind CSS:** Tailwind and PostCSS are included as development dependencies in `package.json` (`tailwindcss`, `autoprefixer`, `postcss`). The configuration files (`tailwind.config.js` and `postcss.config.js`) are already set up to scan the `app/`, `components/` and `hooks/` directories for class names. You don't need to run any additional initialization commands.

4. **Start the development server**:

   ```bash
   npm run dev
   ```

   Then open [http://localhost:3000](http://localhost:3000) in your browser to see the app running. The page will automatically reload when you make changes to the code.

5. To create an **optimized production build**, run:

   ```bash
   npm run build
   npm start
   ```

   This will generate a `.next` directory with compiled assets and start the Next.js server.

## Project structure

The app follows a clean, modular structure to keep concerns separated. Starting with Next.js 13+, this project uses the **App Router**, which relies on an `app/` directory folder:

```
todo-next/
 ├── app/                // App Router entry points (`layout.tsx`, `page.tsx`)
 ├── components/         // Reusable UI components (input, list, item)
 ├── hooks/              // Custom hooks for state management and persistence
 ├── styles/             // Global and component‑scoped styles
 ├── types/              // Type definitions shared across the project
 ├── package.json        // Scripts and dependencies
 ├── tsconfig.json       // TypeScript configuration
 ├── next-env.d.ts       // Next.js TypeScript environment declarations
 └── README.md           // This file
```

### Components

- `TodoInput` – encapsulates the input field and the add button.
- `TodoList` – renders the list of todos or a friendly empty state.
- `TodoItem` – represents a single task, with editing and delete controls.

### Hooks

- `useTodos` – a custom hook that wraps a reducer to manage the array of tasks and persists them to `localStorage`. It exposes the current list of todos and the dispatch function.