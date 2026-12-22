import { useMediaQuery } from '../hooks/useMediaQuery'
import { usePuzzleGame } from '../hooks/usePuzzleGame'
import { STATUS_COLOR, STATUS_LAMP, type LandingProps, type Puzzle } from '../utils/constants'
import Footer from './Footer'
import { ArrowIcon, CheckIcon, KingIcon } from './Icons'
import PuzzleBoard from './PuzzleBoard'

// Puzzle TD3Xt from the catalogue: a back-rank mate whose only solution is Qxa8#.
// It starts after its setup move (Black's Qxc3), so nothing plays on its own, and solving it here isn't recorded.
const PREVIEW_FEN = 'r5k1/2p2ppp/8/p1PQ4/8/2q5/5PPP/4R1K1 w - - 0 25'
const PREVIEW: Puzzle = {
  id: 'TD3Xt',
  title: 'Mate in 1',
  theme: 'backRankMate',
  difficulty: 'Easy',
  rating: 1113,
  popularity: 98,
  description: 'Find the forced checkmate.',
  initialFen: PREVIEW_FEN,
  fen: PREVIEW_FEN,
  preMove: '',
  solution: ['Qxa8#'],
  mateIn: 1,
}

const MODES = [
  { name: 'Daily', text: 'One puzzle a day. Grow your streak.' },
  { name: 'Library', text: '50,000 rated mates, Easy to Hard.' },
  { name: 'Random', text: "A puzzle you haven't solved yet." },
]

// The landing page: a real mate in 1 to play, what Checkmate is, the three modes, and the way in.
// It fits one screen: the board takes the height the rest leaves, and the page scrolls only when that is under 10rem (24.5rem on desktop).
const Landing = ({ onPlay }: LandingProps) => {
  const game = usePuzzleGame(PREVIEW)
  const { status, isSolved } = game
  const isDesktop = useMediaQuery('(min-width: 64rem)')
  // Once solved, desktop shows the way in beside the board, so the button in the text column steps back to a plain one.
  // On narrower screens that button already sits right under the board.
  const playBesideBoard = isDesktop && isSolved
  const caption = isSolved ? 'Checkmate!' : status === 'wrong-flash' ? 'Not that one. Try again.' : 'Your move. White mates in 1.'

  return (
    <div className="flex h-svh flex-col">
      <header>
        {/* The wordmark's 2.75rem line makes the row as tall as the app header's, so the brand stays put when Play opens the game. */}
        <div className="mx-auto flex max-w-[78rem] items-center gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 md:px-8 md:py-3">
          <KingIcon className="size-7 shrink-0 text-accent md:size-8" />
          <span className="font-display text-[1.375rem] leading-11 text-fg md:text-[1.5rem]">Checkmate</span>
        </div>
      </header>

      {/* Below lg everything stacks: headline, board, button, modes (`contents` lets the board sit between the text column's parts).
          From sm that stack is about as wide as its board (27.5rem is the height of the rest, less the side padding), so their edges line up.
          From lg the board's column is as wide as the height left for it (12.75rem is the header, footer, padding and caption),
          but never narrower than the caption row needs once solved (24.5rem). */}
      <main className="mx-auto flex w-full max-w-[78rem] flex-1 flex-col px-3 pt-1 pb-4 sm:px-4 sm:max-lg:max-w-[max(36rem,100svh-27.5rem)] md:px-8 lg:grid lg:grid-cols-[minmax(23.75rem,1fr)_minmax(24.5rem,min(42rem,100svh-12.75rem))] lg:content-center lg:gap-x-12 lg:py-4 xl:gap-x-16">
        {/* From lg the headline starts level with the board's top edge and the modes end level with its bottom edge: pb-13 is the caption row. */}
        <div className="contents lg:flex lg:flex-col lg:pb-13">
          <div className="order-1">
            <h1 className={`font-display text-[clamp(2rem,9.6vw,2.625rem)] leading-10 tracking-[-0.04em] text-fg md:text-[3.25rem] md:leading-none lg:-mt-[0.12em] lg:-ml-[0.03em] lg:text-[4rem] xl:text-[4.75rem] lg:[@media(max-height:43.5rem)]:text-[3.5rem] ${isSolved ? 'slip-out [animation-delay:0ms]' : ''}`}>
              {isSolved ? <>You <br className="max-lg:hidden" />found it.</> : <>Find the <br className="max-lg:hidden" />checkmate.</>}
            </h1>
            <p className="mt-2.5 text-[0.9375rem] leading-[1.375rem] text-pretty text-fg-muted sm:mt-3 sm:max-w-[34rem] sm:text-[1.125rem] sm:leading-7 lg:mt-6 lg:max-w-[27rem] lg:[@media(max-height:43.5rem)]:mt-4">
              Short chess puzzles that all end in mate. A new one every day, and 50,000 more when you want them. No&nbsp;account&nbsp;needed.
            </p>
          </div>

          <button type="button" onClick={onPlay} className={`btn order-3 mt-1 px-5 lg:mt-8 lg:mb-6 lg:self-start lg:[@media(max-height:43.5rem)]:mt-5 lg:[@media(max-height:43.5rem)]:mb-4 ${playBesideBoard ? '' : 'btn-primary'}`}>
            Play today's puzzle <ArrowIcon direction="right" />
          </button>

          {/* Short phones give this height to the board; the paragraph above covers the same ground. */}
          <ul className="order-4 divide-y divide-line border-line max-lg:mt-3 max-lg:[@media(max-height:50rem)]:hidden lg:mt-auto lg:border-y">
            {MODES.map(({ name, text }) => (
              <li key={name} className="flex items-baseline gap-3 py-1.5 text-[0.9375rem] leading-6 sm:py-2 lg:py-3 lg:[@media(max-height:43.5rem)]:py-1.5">
                <h2 className="w-16 shrink-0 font-semibold text-fg">{name}</h2>
                <p className="text-fg-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Below lg the board's box takes the leftover height (at least 10rem, so the page scrolls rather than squash it),
            capped at the figure's width so the caption stays under the board; the board is the box's smaller side. */}
        <figure className="@container order-2 flex flex-col max-lg:mt-4 max-lg:flex-1 max-lg:justify-center">
          <div className="max-lg:flex max-lg:max-h-[100cqw] max-lg:min-h-40 max-lg:flex-1 max-lg:justify-center max-lg:[container-type:size]">
            {/* The app's board, stretched to this box (its own size rule would cap it by the viewport height). */}
            <div className="max-lg:w-[min(100cqw,100cqh)] [&_.board-size]:w-full">
              <PuzzleBoard game={game} />
            </div>
          </div>
          {/* Held at its tallest state from the start (the button's, on desktop), so the board never moves when the text changes. */}
          <figcaption className="mt-1 flex min-h-10 items-center gap-2.5 text-[0.875rem] font-semibold sm:text-[0.9375rem] lg:mt-2 lg:min-h-11 lg:text-[1.0625rem]">
            {isSolved ? (
              <span aria-hidden="true" className="solved-fx chip-in relative grid size-7 flex-none place-items-center rounded-full bg-success text-accent-fg lg:size-8">
                <CheckIcon className="size-4 lg:size-5" />
                <span className="solved-fx animate-ring absolute inset-0 rounded-full border-2 border-success" />
              </span>
            ) : (
              <span aria-hidden="true" className={`lamp ${STATUS_LAMP[status]}`} />
            )}
            <span aria-live="polite" className={isSolved ? 'font-display text-[1.25rem] leading-none text-fg lg:text-[1.5rem]' : STATUS_COLOR[status]}>{caption}</span>
            {/* Dropped on the narrowest phones, where it would wrap the row. */}
            {!isSolved && <span className="ml-auto shrink-0 text-[0.8125rem] font-medium text-fg-muted max-[22.5rem]:hidden lg:text-[0.9375rem]">Drag or tap a piece</span>}
            {playBesideBoard && (
              <button type="button" onClick={onPlay} className="btn btn-primary ml-auto px-5">
                Play today's puzzle <ArrowIcon direction="right" />
              </button>
            )}
          </figcaption>
        </figure>
      </main>

      <Footer />
    </div>
  )
}

export default Landing
