# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A collection of small command-line word games, intended to grow into games based on HTML, CSS, JavaScript and Node.js (per README). Currently there is a single game, `rock-paper-scissors.js`. Each game is a standalone Node script in the repo root.

There is no `package.json`, build step, linter or test suite yet; scripts run directly with Node.

## Commands

- Run the game: `node rock-paper-scissors.js <rock|paper|scissors>` (player move is read from `process.argv[2]`, case-insensitive; invalid input prints usage and exits with code 1)

## Conventions

- `rock-paper-scissors.js` is plain CommonJS-style Node with no dependencies. Keep games dependency-free unless a `package.json` is introduced.
- `*.log` files are git-ignored.

## Custom slash commands

`/review-colors <file>` (in `.claude/commands/`) checks a file against the standard palette: primary `#FF6B6B`, secondary `#4ECDC4`, accent `#95E1D3`. It is relevant to the planned HTML/CSS side of the project, not the CLI games. `.claude/commands/review.md` exists but is currently empty.
