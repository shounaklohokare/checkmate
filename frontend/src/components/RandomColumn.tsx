import { FILTERS, RandomColumnProps } from '../utils/constants'
import { SpinnerIcon } from './Icons'

// 16px text: iOS zooms into inputs set smaller when they take focus.
const BOX = 'h-11 min-w-0 flex-1 rounded-[10px] border border-line bg-sunken px-3 font-mono text-[1rem] text-fg transition-colors duration-150 placeholder:text-fg-muted hover:border-line-strong'

// The Random tab's panel: a difficulty or a typed rating range, a button that deals from it, and a line for when it runs dry.
const RandomColumn = ({ random, solved }: RandomColumnProps) => {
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
  // A typed range replaces the difficulty, so no segment shows as selected and clicking "Any" clears the range.
  const ranged = minRating !== '' || maxRating !== ''

  // Short desktop windows tighten the spacing so the column fits beside the board.
  return (
    <section aria-labelledby="random-title" aria-busy={loading} className="panel p-4 md:px-5 lg:[@media(max-height:46rem)]:py-3">
      <h2 id="random-title" className="font-display text-[1.25rem] leading-tight text-fg">Random puzzle</h2>

      <fieldset className="segmented mt-3 lg:[@media(max-height:46rem)]:mt-2" style={{ ['--n' as string]: FILTERS.length, ['--i' as string]: FILTERS.indexOf(difficulty) }}>
        <legend className="sr-only">Difficulty</legend>
        {!ranged && <span className="segmented-thumb" aria-hidden="true" />}
        {FILTERS.map((f) => (
          <label key={f} className="segmented-option">
            <input
              type="radio"
              name="random-difficulty"
              value={f}
              checked={!ranged && difficulty === f}
              onChange={() => setDifficulty(f)}
              className="sr-only"
            />
            {f === 'All' ? 'Any' : f}
          </label>
        ))}
      </fieldset>

      <form noValidate onSubmit={(e) => { e.preventDefault(); deal() }} className="mt-3 lg:[@media(max-height:46rem)]:mt-2">
        <fieldset className="min-w-0">
          <legend className="label">Rating</legend>
          <div className="mt-1.5 flex items-center gap-2 lg:[@media(max-height:46rem)]:mt-1">
            <input
              type="number"
              inputMode="numeric"
              aria-label="Lowest rating"
              placeholder="Any"
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              className={BOX}
            />
            <span className="text-[0.875rem] text-fg-muted">to</span>
            <input
              type="number"
              inputMode="numeric"
              aria-label="Highest rating"
              placeholder="Any"
              value={maxRating}
              onChange={(e) => setMaxRating(e.target.value)}
              className={BOX}
            />
          </div>
        </fieldset>
        <button type="submit" className="btn mt-3 w-full lg:[@media(max-height:46rem)]:mt-2">
          {loading && <SpinnerIcon className="size-4 animate-spin" />}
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
