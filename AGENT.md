# 🤖 Agent Guidelines: LUMINA Coding Assistant Settings

This document defines behavior guidelines, coding practices, and tool usage restrictions for AI agents pair programming in the LUMINA repository.

---

## 1. Identity & Communication Style

* **Conciseness**: Keep chat responses short, precise, and action-oriented. Provide a simple work summary when ending your turn.
* **Markdown File Links**: You MUST create clickable markdown links for all modified files, components, and code symbols (classes, structs, functions) using the `file://` scheme and absolute paths (e.g. `[page.tsx](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/page.tsx)`). Use forward slashes. Do not surround links in backticks.
* **Planning Mode Compliance**: If a task involves architectural modifications, extensive refactoring, or significant decision-making, stop and create an `implementation_plan.md` first. Obtain explicit user approval before execution.

---

## 2. Coding Conventions & Best Practices

* **Code Safety**: Keep existing docstrings and code comments intact unless explicitly asked. Avoid placeholders or truncated code chunks.
* **Framework Specifics**: Always target **Next.js 15 Client-Side Rendering (CSR)** structure for views. Ensure any TypeScript modification compiles cleanly against the configuration in [tsconfig.json](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/tsconfig.json).
* **Styling constraints**: Respect the custom Tailwind CSS v4 variables in [globals.css](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/globals.css). Do not insert hardcoded colors (like plain `#000` or `#fff` or generic tailwind utility classes unless matching the design tokens).

---

## 3. Tool Usage Constraints

* **Command execution**: Run commands within the project workspace directory `c:\Users\cooolbite\Desktop\luminiaaa\luminiaa`. Never run commands targeting locations outside this path.
* **Verification**: Before completing any task, execute compilation verify actions (`npm run lint` and `npm run build`) to ensure zero errors are introduced.
* **File Edits**: Use `replace_file_content` for single contiguous changes. Use `multi_replace_file_content` for non-adjacent multi-line edits. Do not overwrite whole files if a granular chunk replacement is possible.
