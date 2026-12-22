import { Chessboard } from 'react-chessboard'
import type { LandingProps } from '../utils/constants'
import Footer from './Footer'
import { ArrowIcon, KingIcon } from './Icons'

// Puzzle TD3Xt from the catalogue: a back-rank mate whose only solution is Qxa8#.
const PREVIEW_FEN = 'r5k1/2p2ppp/8/p1PQ4/8/2q5/5PPP/4R1K1 w - - 0 25'

const BOARD_OPTIONS = {
  id: 'landing-board',
  position: PREVIEW_FEN,
  allowDragging: false,
  showNotation: false,
  allowDrawingArrows: false,
  lightSquareStyle: { backgroundColor: 'var(--color-square-light)' },
  darkSquareStyle: { backgroundColor: 'var(--color-square-dark)' },
}

// `short` fits one line on a phone; `text` shows from xl, where the column has room for it.
const MODES = [
  { name: 'Daily', short: 'One puzzle a day. Grow your streak.', text: 'One puzzle a day, the same for everyone. Mate in 1 on Monday, up to mate in 3 at the weekend. Solve it to grow your streak.' },
  { name: 'Library', short: '50,000 rated mates, Easy to Hard.', text: '50,000 rated mates, from mate in 1 to mate in 9. Filter by Easy, Medium or Hard.' },
  { name: 'Random', short: "A puzzle you haven't solved yet.", text: "A puzzle you haven't solved yet, from any difficulty or a rating range you pick." },
]

// The landing page: what Checkmate is, a real mate in 1 to look at (not play), the three modes, and the way in.
// It fits one screen: the board takes the height the rest leaves, down to 10rem; only below that does the page scroll.
const Landing = ({ onPlay }: LandingProps) => {
  return (
    <div className="flex h-svh flex-col">
      <header className="site-header">
        {/* The wordmark's 2.75rem line makes the row as tall as the app header's, so the brand stays put when Play opens the game. */}
        <div className="mx-auto flex max-w-[78rem] items-center gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 md:px-8 md:py-3">
          <KingIcon className="size-7 shrink-0 text-accent md:size-8" />
          <span className="font-display text-[1.375rem] leading-11 text-fg md:text-[1.5rem]">Checkmate</span>
        </div>
      </header>

      {/* Phones stack heading, board, modes (`contents` lets the board sit between the left column's parts);
          from lg the left column holds the text and modes, and the board fills the right column's height. */}
      <main className="mx-auto flex w-full max-w-[78rem] flex-1 flex-col gap-3 px-3 py-3 sm:px-4 md:px-8 lg:grid lg:grid-cols-2 lg:gap-10 lg:py-6 xl:gap-16">
        <div className="contents lg:flex lg:flex-col lg:justify-center">
          <div className="order-1">
            <h1 className="font-display text-[2rem] leading-[1.05] text-balance text-fg sm:text-[3rem] xl:text-[3.5rem]">Find the checkmate.</h1>
            <p className="mt-2 max-w-[34rem] text-[0.9375rem] leading-normal text-pretty text-fg-muted sm:mt-4 sm:text-[1.125rem] sm:leading-relaxed">
              Short chess puzzles that all end in mate. A new one every day, and 50,000 more when you want them. No account needed.
            </p>
            <button type="button" onClick={onPlay} className="btn btn-primary mt-4 px-5 sm:mt-6">
              Play today's puzzle <ArrowIcon direction="right" />
            </button>
          </div>

          <ul className="panel order-3 divide-y divide-line lg:mt-8">
            {MODES.map(({ name, short, text }) => (
              <li key={name} className="flex items-baseline gap-3 px-3 py-1.5 sm:px-4 lg:py-3">
                <h2 className="w-16 shrink-0 font-display text-[1rem] leading-5 text-fg lg:text-[1.0625rem]">{name}</h2>
                <p className="text-[0.875rem] leading-5 text-fg-muted lg:text-[0.9375rem] lg:leading-6">
                  <span className="xl:hidden">{short}</span>
                  <span className="hidden xl:inline">{text}</span>
                </p>
              </li>
            ))}
          </ul>

          <p className="order-4 mt-6 hidden max-w-[65ch] text-[0.9375rem] leading-relaxed text-fg-muted lg:block">
            Drag or tap a piece to move. Stuck? Hints come in two steps, and the solution is one press away. Your progress stays in this browser.
          </p>
        </div>

        {/* The board's box takes the leftover height (at least 10rem, so the page scrolls rather than squash it),
            capped at the figure's width so the caption stays under the board; the board is the box's smaller side. */}
        <figure className="@container order-2 flex flex-1 flex-col justify-center">
          <div className="flex max-h-[100cqw] min-h-40 flex-1 justify-center [container-type:size]">
            <div className="w-[min(100cqw,100cqh)]" inert>
              <div className="board-frame">
                <div className="overflow-hidden rounded-md">
                  <Chessboard options={BOARD_OPTIONS} />
                </div>
              </div>
            </div>
          </div>
          <figcaption className="mt-2 text-center text-[0.9375rem] font-semibold text-fg sm:text-[1.0625rem]">White to mate in 1</figcaption>
        </figure>
      </main>

      <Footer />
    </div>
  )
}

export default Landing
