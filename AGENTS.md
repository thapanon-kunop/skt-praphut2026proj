# AGENTS.md

Instructions for AI agents working on this project. Read this file first, then read the file that matches the section you are asked to work on.

## 1. Project Overview

This is a school project for a Buddhism class on the topic **Makha Bucha Day (วันมาฆบูชา)**.

The project has **two sections**:

| Section             | Source file        | Purpose                            |
| ------------------- | ------------------ | ---------------------------------- |
| Information section | [INFO.md](INFO.md) | Presents the Makha Bucha content   |
| Game section        | [GAME.md](GAME.md) | A quiz game that tests the content |

## 2. Language Rules (Important)

- All instruction files (`AGENTS.md`, `GAME.md`) may be written in **English** (U.S. spelling) or **Thai**.
- **Everything the end user sees must be in Thai.** This includes UI text, buttons, messages, questions, answers, explanations, and any text a work product displays.
- Code, identifiers, comments, and file names are in English.
- When talking to the project owner, reply in the language the owner uses.

## 3. How to Interpret Prompts

The owner may refer to the sections in different ways. Map them as follows:

- "information section", "info section", "info", "เนื้อหา" → the **Information section** → work from `INFO.md`.
- "game section", "game", "เกม" → the **Game section** → work from `GAME.md`.

If a prompt does not make clear which section it targets, ask the owner before making changes.

Do only what the prompt asks. Do not work on the other section unless told to.

## 4. Information Section

- Source of truth: [INFO.md](INFO.md).
- **Presentation is up to you.** Choose the layout, structure, and visual style yourself.
- **Content must be complete.** Every piece of content in `INFO.md` must appear in the output. Do not drop, shorten away, or skip any part.

### Do

- Keep every fact, name, number, and list item from `INFO.md`.
- Make the page readable and well organized.

### Do Not

- Do not add historical or religious facts that are not in `INFO.md`.
- Do not change the meaning of the content.
- Do not leave out sections because they seem repetitive.

## 5. Game Section

- Source of truth: [GAME.md](GAME.md). Follow it exactly.
- The game uses **only** the content provided by the owner (`INFO.md` and the question prompts the owner sends later).
- **Do not write quiz questions on your own.** The owner will send the question prompts separately, when they are ready. Until then, build the system and leave the question banks empty.

### Do Not

- Do not invent questions, answer choices, explanations, or hints.
- Do not create extra pages beyond what `GAME.md` allows (no Leaderboard page, no Lesson page).
- Do not invent facts that are not in the provided content.

## 6. General Rules for Agents

1. **Never fabricate facts.** This is a Buddhism project. If something is not in the provided material, do not add it. Ask the owner instead.
2. **Do not change meaning.** You may reword or restructure for clarity, but keep the original intent.
3. **Stay in scope.** Only change what the prompt asks for.
4. **Keep the project organized.** Keep HTML, CSS, and TypeScript separated and tidy.
5. **Ask when unsure.** A short question is better than a wrong assumption.

## 7. Quick Reference

| If the owner says...                 | You should...                                                           |
| ------------------------------------ | ----------------------------------------------------------------------- |
| "Do the info section"                | Build the content pages from `INFO.md`, with complete content, in Thai  |
| "Do the game"                        | Build the game per `GAME.md`, in Thai, with empty question banks        |
| "Here are the questions for level N" | Add them to that level's question bank, using only the provided content |
| "Add a hint/explanation"             | Use only the text the owner provided                                    |
