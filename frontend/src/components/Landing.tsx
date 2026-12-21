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

const MODES = [
  { name: 'Daily', text: 'One puzzle a day, the same for everyone. Mate in 1 on Monday, up to mate in 3 at the weekend. Solve it to grow your streak.' },
  { name: 'Library', text: '50,000 rated mates, from mate in 1 to mate in 9. Filter by Easy, Medium or Hard.' },
  { name: 'Random', text: "A puzzle you haven't solved yet, from any difficulty or a rating range you pick." },
]

// The landing page: what Checkmate is, a real mate in 1 to look at (not play), the three modes, and the way in.
const Landing = ({ onPlay }: LandingProps) => {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="site-header">
        {/* The wordmark's 2.75rem line makes the row as tall as the app header's, so the brand stays put when Play opens the game. */}
        <div className="mx-auto flex max-w-[78rem] items-center gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 md:px-8 md:py-3">
          <KingIcon className="size-7 shrink-0 text-accent md:size-8" />
          <span className="font-display text-[1.375rem] leading-11 text-fg md:text-[1.5rem]">Checkmate</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[78rem] flex-1 px-3 pt-8 pb-12 sm:px-4 md:px-8 lg:pt-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h1 className="font-display text-[2.5rem] leading-[1.05] text-balance text-fg sm:text-[3rem] lg:text-[3.5rem]">Find the checkmate.</h1>
            <p className="mt-5 max-w-[34rem] text-[1.0625rem] leading-relaxed text-pretty text-fg-muted sm:text-[1.125rem]">
              Short chess puzzles that all end in mate. A new one every day, and 50,000 more when you want them. No account needed.
            </p>
            <button type="button" onClick={onPlay} className="btn btn-primary mt-8 px-5">
              Play today's puzzle <ArrowIcon direction="right" />
            </button>
          </div>

          <figure className="board-size max-w-[28rem] lg:max-w-none lg:justify-self-end">
            <div inert>
              <div className="board-frame">
                <div className="overflow-hidden rounded-md">
                  <Chessboard options={BOARD_OPTIONS} />
                </div>
              </div>
            </div>
            <figcaption className="mt-3 text-center text-[1.0625rem] font-semibold text-fg">White to mate in 1</figcaption>
          </figure>
        </div>

        <div className="mt-14 grid gap-3 lg:mt-16 lg:grid-cols-3 lg:gap-4">
          {MODES.map(({ name, text }) => (
            <div key={name} className="panel px-5 py-5">
              <h2 className="font-display text-[1.25rem] leading-tight text-fg">{name}</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-muted">{text}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-[65ch] text-[0.9375rem] leading-relaxed text-fg-muted">
          Drag or tap a piece to move. Stuck? Hints come in two steps, and the solution is one press away. Your progress stays in this browser.
        </p>
      </main>

      <Footer />
    </div>
  )
}

export default Landing
