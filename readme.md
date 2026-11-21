# Child Course: Python Club

This Spanish-language course introduces Python through 32 guided missions for a
child around nine years old. Each mission presents one idea, a runnable
example, a challenge to solve in an external editor, two comprehension
questions, and a progress star.

## Start the course

Open `index.html` in a browser. Reading the missions and saving quiz progress do
not require an application server or an account. This folder is self-contained:
it can be copied elsewhere and still works.

## First time on a computer

Start with the "Prepara tu nave" page (`index.html#preparar`). It explains the
mouse, the keyboard symbols used in code, installing Python, creating a folder,
and writing, saving and running a first program with IDLE (File > New File,
File > Save As, then F5). Sit next to the child and read the steps aloud.

## What every mission contains

- A story and the idea of the day.
- New words with their meaning, including English keywords such as `print`.
- The example read line by line, plus what appears on screen.
- A typing drill based on a short excerpt in later missions. Each line turns green when
  it is right, pasting is disabled, and code cannot be copied from the page.
- Keyboard help listing only the symbols used by that mission, with the Alt
  code (for example `\` is Alt + 92) and the key combination.
- A challenge with a hint and a write, save, run, look routine.
- The most common mistake and how to fix it.
- Two questions that must be answered correctly to earn the star.

When a program calls `input()`, type the response in the IDLE window where the
question appears and press Enter. Keep each attempt in a separate,
descriptively named file so the child can compare versions.

## Mission route

- Stage 1, missions 1–12: instructions, text, numbers, variables, input,
  decisions, loops, functions, lists, errors, and a first small game.
- Stage 2, missions 13–22: returned values, modules, exceptions, files, CSV,
  version control, tests, classes, types, and algorithms.
- Stage 3, missions 23–32: dates, money, databases, safe changes, design, APIs,
  applications, security, integration tests, and a final project.

The browser stores quiz progress locally. Clearing browser storage or changing
browsers does not transfer that progress automatically.

## Verify the course

Run `pnpm check` with Node.js and Python 3.13 available. It checks the
JavaScript, the structure of the mission guides, and the output of all 32
runnable Python examples.
