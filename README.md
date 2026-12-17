# Checkmate - Chess Puzzle Trainer

A web app for practising checkmate patterns: solve a new daily puzzle, or browse a library of 50,000 rated mates from mate in 1 to mate in 9.

**Live demo:** https://checkmate-puzzles-production.up.railway.app

## Features

- **Daily puzzle.** Everyone gets the same puzzle on a given date, and difficulty rises through the week (mate in 1 on Monday, mate in 3 on Sunday). If you've already solved it, you get a backup puzzle of similar difficulty instead.
- **Library.** Filter by difficulty and page through the catalogue. The page size adapts so the board and list fit on screen without scrolling.
- **Random.** Get a random puzzle you haven't solved yet, from any difficulty, one difficulty, or a rating range you type.
- **Play.** Drag or tap pieces to move. The opponent replies automatically. Hints come in two steps (first the piece, then the move), and you can replay the full solution or reset the puzzle. On the final move, any checkmate counts.
- **Progress.** Solved puzzles and your daily streak are saved in the browser. There are no accounts.
- **Sound.** Effects are synthesized with the Web Audio API (no audio files) and can be muted.
- Responsive layout for desktop and phones.

## Puzzle catalogue

| Difficulty | Puzzles | Rating     |
|------------|--------:|------------|
| Easy       | 25,000  | 800–1499   |
| Medium     | 17,500  | 1500–1999  |
| Hard       | 7,500   | 2000–2569  |

Most puzzles are mate in 2 or 3.

## Tech stack

| Layer    | Tools |
|----------|-------|
| Frontend | React 19, TypeScript, Vite 8, Tailwind CSS v4, chess.js, react-chessboard |
| Backend  | FastAPI, SQLAlchemy 2.0, Pydantic v2, Alembic |
| Database | SQLite (committed, default) or PostgreSQL |
| Testing  | Vitest + Testing Library, pytest + FastAPI `TestClient` |
| Deploy   | Docker: nginx serves the static build, uvicorn runs the API |
