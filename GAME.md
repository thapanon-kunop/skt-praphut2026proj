# Project: Jingjo's Buddha Game

Build an educational quiz game website on the topic **"Makha Bucha Day" (วันมาฆบูชา)**, using an adventure treasure-hunt concept (Adventure Quiz Game).

> **Language rule:** This file is written in English, but the game itself (all UI text, story, buttons, messages, questions, answers, explanations) must be **entirely in Thai**.

## 0. Important: Do NOT Create Questions Yet

- **Do not write any quiz questions, answer choices, explanations, or hints.** The project owner will send the question prompts separately when they are ready.
- Build the complete game system now, but leave every level's question bank **empty** (see Section 8).
- Never invent placeholder questions with made-up content.
- When the owner later sends questions for a level, add them to that level's question bank using only the content provided.

## 1. Game Goal

Create a quiz game that makes players enjoy reviewing what they know about Makha Bucha Day. Players must clear **6 missions (levels)** to collect keys and open the Treasure Chest of Dharma.

## 2. Technology

- HTML
- CSS (Tailwind CSS)
- TypeScript
- LocalStorage to save player progress
- No backend and no sign-up system

## 3. Design

- Fantasy Adventure / Treasure Hunt theme
- Color palette: dark green, gold, and brown
- Illustrations of an ancient temple, forest, mountains, treasure chest, and keys
- Beautiful, modern, and feels like a real game
- Animations for page transitions, opening the chest, and receiving rewards
- Responsive: Desktop, Tablet, and Mobile
- All text in Thai

## 4. Pages

There are **exactly 5 pages**:

1. Home Page
2. Map Page
3. Quiz Page
4. Result Page
5. Victory Page

**Do not create a Leaderboard page. Do not create a Lesson page or any page that teaches content.**

## 5. Game System Details

### Home Page

- Show the game name: **Jingjo's Buddha Game**
- Show a short story for the game
- "Start Adventure" button
- "Continue" button, shown when saved game data exists

### Map Page

- Show an adventure map with all 6 levels
- Level 1 is unlocked from the start
- Other levels stay locked until the previous level is passed
- Show each level's status: Locked, Unlocked, or Completed
- Show the number of keys collected
- Show the score and collected coins
- Unlocked levels can be selected

### Quiz Page

- Each level has 5 questions
- Questions are picked at random from the level's question bank
- Multiple choice with 4 options
- 15 seconds per question
- Show a countdown timer bar
- The player can select only one option
- When the player confirms the answer, check whether it is correct
- Correct answer: 10 points and 2 coins
- Wrong answer: no points
- Time runs out: counts as a wrong answer
- Show the correct answer with an explanation
- Hint button: costs 5 coins per use
- Prevent answering the same question twice or earning points twice for the same question
- After all 5 questions, go to the Result Page

### Pass Conditions

- Full score is 50 points
- The player needs at least 30 points to pass
- Passing a level gives 1 key
- Each level's key can be earned only once
- Passing the current level unlocks the next level
- If the player fails, they can replay the same level
- Save the highest score of each level

### Result Page

Show:

- Score earned
- Number of correct and wrong answers
- Pass or fail status
- Key earned
- "Back to Map" button
- "Play Again" button when the player failed

### Victory Page

- Show a large treasure chest image
- When the player has all 6 keys, they can click to open the chest
- Play the chest-opening animation
- Show a congratulations message on winning
- Show total score, total coins, and number of keys
- "Back to Home" button
- Reward effect animations

## 6. The 6 Levels

| Level | Name (Thai)          | Topic                                                                                                                          |
| ----- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 1     | ป่าแห่งความรู้       | History and significance of Makha Bucha Day                                                                                    |
| 2     | วิหารจาตุรงคสันนิบาต | The 4 miraculous events (เหตุการณ์มหัศจรรย์ 4 ประการ)                                                                          |
| 3     | ถ้ำโอวาทปาติโมกข์    | The 3 Principles: do no evil, do good, purify the mind (ไม่ทำความชั่วทั้งปวง ทำความดีให้ถึงพร้อม และทำจิตใจให้บริสุทธิ์ผ่องใส) |
| 4     | หุบเขาแห่งธรรม       | The 4 Ideals: patience (ขันติ), non-violence (อหิงสา), tranquility (ความสงบ), and nirvana (ความนิพพาน)                         |
| 5     | ปราสาทแห่งปัญญา      | The 6 Methods according to the Ovadapatimokkha (วิธีการ 6 ตามหลักโอวาทปาติโมกข์)                                               |
| 6     | วิหารขุมทรัพย์       | Buddhist activities on Makha Bucha Day: morning, daytime, and evening, plus community service activities                       |

Use the Thai level names exactly as written above.

## 7. Data Saving (LocalStorage)

Save the following:

- Highest score of each level
- Level unlock status
- Level pass status
- Number of keys earned
- Number of coins
- Game progress

Refreshing the website must **not** lose any data.

## 8. Development Requirements

- Keep HTML, CSS, and TypeScript files separated and organized
- Use TypeScript functions separated by system (e.g., storage, timer, quiz, scoring, navigation)
- Create a **Question Bank separated by level**, with each level's bank **empty for now** (see Section 0). Define a clear type for a question (question text, 4 options, correct answer, explanation, hint) so the owner's questions can be added later
- Do not repeat questions within the same play-through
- Check the pass condition correctly
- Prevent earning the same key twice
- Prevent repeated button clicks from adding extra points
- Stop the timer when the question changes or when the player leaves the game page
- Verify that LocalStorage saving works
- **Use only the content provided by the owner. Do not make up any additional historical facts.**

## 9. Expected Result

A website that is **actually playable**, not just a sample UI. Every button must work and every system must be connected, so the game can be played from the first page to the end.

Because the question banks are empty at first, make the game handle an empty bank gracefully (for example, show a Thai message that the level has no questions yet) instead of crashing. Once the owner adds questions, the full flow must work.

## 10. Do / Do Not

### Do

- Build all 5 pages and connect every system together
- Write all visible text in Thai
- Keep the code organized and typed
- Ask the owner if something is unclear

### Do Not

- Do not write quiz questions, options, explanations, or hints on your own
- Do not add a Leaderboard page or a Lesson page
- Do not add facts that are not in the provided content
- Do not use a backend or a sign-up system
- Do not use another game name; the name is always **Jingjo's Buddha Game**

## 11. Where to Start

Start by creating the project structure and building all pages, then connect all systems together. Questions will come later from the owner.
