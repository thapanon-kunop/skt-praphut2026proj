# Contributing Guide

Thank you for your interest in **Jingjo's Buddha Game**.

This project is developed as a student project and maintained by its owner. It is **not an open-source project and does not accept Issues or Pull Requests from others**. This document serves as a development guideline for the project owner.

## Project Scope

This is a quiz adventure game about Makha Bucha Day, featuring six levels and five main pages: Home, Map, Quiz, Result, and Victory.

The project uses HTML, CSS, Tailwind CSS, and TypeScript. It uses LocalStorage to save game progress and does not include a backend or user registration system.

## Development Environment

The project uses the following development tools:

- **Node.js** — JavaScript runtime
- **pnpm** — Package manager
- **Vite** — Development server and build tool
- **TypeScript** — Type-safe JavaScript development

### Requirements

- Node.js 20.19+ or 22.12+
- pnpm
- Git

## Getting Started

Clone the repository and navigate to the project directory:

```bash
git clone https://github.com/thapanon-kunop/skt-praphut2026proj.git
cd skt-praphut2026proj
```

Install project dependencies using pnpm:

```bash
pnpm install --frozen-lockfile
```

Start the local development server:

```bash
pnpm dev
```

Vite will provide a local URL in the terminal. Open that URL in your browser to preview the application.

## Available Scripts

| Command          | Description                                                |
| ---------------- | ---------------------------------------------------------- |
| `pnpm dev`     | Start the Vite development server                          |
| `pnpm build`   | Run TypeScript checks and build the production application |
| `pnpm preview` | Preview the production build locally                       |

Before considering a change complete, run the production build:

```bash
pnpm build
```

## Before Making Changes

Please review the following documents to understand the project's requirements and scope:

- [AGENTS.md](AGENTS.md) — Development guidelines and project requirements
- [INFO.md](INFO.md) — Makha Bucha Day educational content used in the information section
- [GAME.md](GAME.md) — Game requirements and specifications

## Development Guidelines

- Keep the project structure and scope consistent with the project documentation.
- All user-facing application text must be in Thai.
- Use only information provided or approved by the project owner. Do not invent educational facts or quiz questions without approval.
- Preserve all required educational content without removing information or changing its meaning.
- Follow the specifications in GAME.md for game mechanics, levels, points, coins, keys, and progress tracking.
- Handle empty question banks gracefully without displaying missing or invalid questions.
- Do not add features or pages that conflict with the project requirements, such as a leaderboard, lesson page, backend, or user registration system, without the project owner's approval.
- Write readable and maintainable code, use meaningful names, and follow the existing code style.
- Keep dependencies and the pnpm lockfile consistent when making dependency changes.

## Before Finalizing Changes

Before considering a change complete, verify that:

- It does not conflict with AGENTS.md, INFO.md, or GAME.md.
- All user-facing text is in Thai.
- Educational content is accurate and based on approved information.
- Navigation, level progression, gameplay, and LocalStorage progress tracking still follow the specifications.
- Relevant edge cases, such as empty question banks or locked levels, have been considered.
- The project builds successfully using \`pnpm build\`.

## Issues and Pull Requests

Development decisions and project changes are managed by the project owner. **This project does not accept Issues or Pull Requests from external contributors.**
