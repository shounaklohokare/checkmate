import { FILTERS, RATING_BANDS, RandomColumnProps, RandomPick } from '../utils/constants'
import { SpinnerIcon } from './Icons'

const PICKS: RandomPick[] = [...FILTERS, 'Custom']

// 16px text: iOS zooms into inputs set smaller when they take focus.
const BOX = 'h-11 min-w-0 flex-1 rounded-[10px] border border-line bg-sunken px-3 font-mono text-[1rem] text-fg transition-colors duration-150 placeholder:text-fg-muted hover:border-line-strong'

// The Random tab's panel: one Difficulty choice (Custom opens two rating boxes), a button that deals from it, and a line for when it runs dry.
const RandomColumn = ({ random, solved, quiet = false }: RandomColumnProps) => {
  const { difficulty, minRating, maxRating, loading, error, empty, setDifficulty, setMinRating, setMaxRating, deal } = random

  // A failed deal leaves the last empty outcome in place, so the error goes first.
  const message = error
    ? "Couldn't load a puzzle."
    : empty === 'none'
      ? 'No puzzles in this range.'
      : empty === 'exhausted'
        ? solved ? "You've solved every puzzle in this range." : 'No other unsolved puzzles in this range.'
        : ''
  const tone = error ? 'text-danger' : empty === 'exhausted' && solved ? 'text-success' : 'text-fg'
  const [low, high] = RATING_BANDS[difficulty === 'Custom' ? 'All' : difficulty]

  // Short desktop windows tighten the spacing so the column fits beside the board.
  return (
    <section aria-labelledby="random-title" aria-busy={loading} className="panel p-4 md:px-5 lg:[@media(max-height:46rem)]:py-3">
      <h2 id="random-title" className="font-display text-[1.25rem] leading-tight text-fg">Random puzzle</h2>
      <p className="mt-0.5 text-[0.8125rem] leading-snug text-fg-muted">A puzzle you haven't solved yet.</p>

      <form noValidate onSubmit={(e) => { e.preventDefault(); deal() }} className="mt-3 lg:[@media(max-height:46rem)]:mt-2">
        <fieldset className="min-w-0">
          <legend className="label">Difficulty</legend>
          {/* The label size follows the panel's width, so all five fit a 320px phone and the narrowest desktop column. */}
          <div className="segmented @container mt-1.5" style={{ ['--n' as string]: PICKS.length, ['--i' as string]: PICKS.indexOf(difficulty) }}>
            <span className="segmented-thumb" aria-hidden="true" />
            {PICKS.map((p) => (
              <label key={p} className="segmented-option px-0 text-[clamp(0.75rem,4.5cqw,0.875rem)]">
                <input
                  type="radio"
                  name="random-difficulty"
                  value={p}
                  checked={difficulty === p}
                  onChange={() => setDifficulty(p)}
                  className="sr-only"
                />
                {p === 'All' ? 'Any' : p}
              </label>
            ))}
          </div>
        </fieldset>

        {difficulty === 'Custom' ? (
          <>
            <div className="mt-2 flex items-center gap-2 text-[0.875rem] text-fg-muted">
              Rated
              <input
                type="number"
                inputMode="numeric"
                aria-label="Lowest rating"
                aria-describedby="rating-hint"
                placeholder={String(low)}
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
                className={BOX}
              />
              to
              <input
                type="number"
                inputMode="numeric"
                aria-label="Highest rating"
                aria-describedby="rating-hint"
                placeholder={String(high)}
                value={maxRating}
                onChange={(e) => setMaxRating(e.target.value)}
                className={BOX}
              />
            </div>
            <p id="rating-hint" className="mt-1.5 text-[0.8125rem] leading-snug text-fg-muted">From {low} (easiest) to {high} (hardest)</p>
          </>
        ) : (
          <p aria-live="polite" className="mt-2 text-[0.8125rem] leading-snug text-fg-muted">
            Rated <span className="font-mono">{low}</span> to <span className="font-mono">{high}</span>
          </p>
        )}

        <button type="submit" className={`btn ${quiet ? '' : 'btn-primary'} mt-3 w-full lg:[@media(max-height:46rem)]:mt-2`}>
          {/* The spinner's own arc is the button's blue, so it takes the text colour here. */}
          {loading && <SpinnerIcon className="size-4 animate-spin [&>path]:stroke-current" />}
          New puzzle
        </button>
      </form>

      <div className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-2 ${message ? 'mt-3 lg:[@media(max-height:46rem)]:mt-2' : ''}`}>
        <p role="status" aria-live="polite" className={`text-[0.875rem] leading-snug ${tone}`}>{message}</p>
        {error && <button type="button" className="btn" onClick={deal}>Try again</button>}
      </div>
    </section>
  )
}

export default RandomColumn
