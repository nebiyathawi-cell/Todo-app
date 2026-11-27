## Welcome! 👋

# Todo App

![Todo App Preview](./Screenshot%20(85).png)

A responsive Todo application built with **Vanilla TypeScript**, **Vite**, and **Tailwind CSS**. This project helps users organize daily tasks with a clean interface and simple task management features.

## Live Demo

[View Live Site](#)
## Features

- Add new todos.
- Mark todos as completed or active.
- Delete individual todos.
- Filter todos by All, Active, and Completed.
- Clear all completed todos.
- Display the number of remaining active todos.
- Light and dark theme toggle.
- Save todos and theme preference using Local Storage.
- Responsive layout for desktop and mobile devices.

## Built With

- HTML5
- Tailwind CSS v4 (Browser CDN)
- Vanilla TypeScript
- Vite
- Local Storage API

## Getting Started

To run this project locally:

### 1. Clone the repository

```bash
git clone https://github.com/nebiyathawi-cell/Todo-app
```

### 2. Navigate to the project directory

```bash
cd Todo-app
```

### 3. Install dependencies

```bash
pnpm install
```

### 4. Start the development server

```bash
pnpm dev
```

Open the local URL provided by Vite in your browser.

## Project Structure

```text
Todo-app/
├── public/
├── images/
├── src/
│   ├── types/
│   │   └── todo.ts
│   ├── utils/
│   │   └── storage.ts
│   ├── main.ts
│   └── style.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## What I Learned

Through this project, I practiced:

- Working with TypeScript interfaces and type aliases.
- Selecting and manipulating DOM elements with TypeScript.
- Handling form submissions and browser events.
- Using event delegation.
- Working with arrays using `map()` and `filter()`.
- Managing application state.
- Persisting data with Local Storage.
- Implementing light and dark themes.
- Building responsive layouts with Tailwind CSS.

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) for the project challenge and design.
- [Vite](https://vite.dev/) for the development environment.
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling.

---

**Built as part of my frontend development learning journey.**
