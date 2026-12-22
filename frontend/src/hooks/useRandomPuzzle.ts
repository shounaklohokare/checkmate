import { useCallback, useRef, useState } from "react";
import { pickRandom, randomParams } from "../utils/random.ts";
import { RATING_BANDS } from "../utils/constants.ts";
import type { Puzzle, RandomEmpty, RandomPick, RandomState } from "../utils/constants.ts";

// The Random tab's range and the puzzle it dealt.
// Lives in App so the dealt puzzle survives mode switches.
export const useRandomPuzzle = (solvedIds: ReadonlySet<string>): RandomState => {
  const [difficulty, setDifficultyState] = useState<RandomPick>("All");
  const [minRating, setMinRatingState] = useState("");
  const [maxRating, setMaxRatingState] = useState("");
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [empty, setEmpty] = useState<RandomEmpty | null>(null);

  // Only the latest deal may write state.
  const requestId = useRef(0);

  // Set once a rating is typed: from then on Custom keeps the user's own numbers.
  const typed = useRef(false);

  const deal = useCallback((): void => {
    const id = ++requestId.current;
    setLoading(true);
    setError(false);
    const skip = (puzzleId: string) => solvedIds.has(puzzleId) || puzzleId === puzzle?.id;
    pickRandom(randomParams(difficulty, minRating, maxRating), skip).then((picked) => {
      if (id !== requestId.current) return;
      if (typeof picked === "string") {
        setEmpty(picked);
      } else {
        setPuzzle(picked);
        setEmpty(null);
      }
    }).catch(() => {
      if (id === requestId.current) setError(true);
    }).finally(() => {
      if (id === requestId.current) setLoading(false);
    });
  }, [solvedIds, puzzle, difficulty, minRating, maxRating]);

  // A changed range clears the last empty result and supersedes a deal still in flight: both belong to the old range.
  const rangeChanged = useCallback((): void => {
    setEmpty(null);
    requestId.current++;
    setLoading(false);
  }, []);

  const setDifficulty = useCallback((d: RandomPick): void => {
    setDifficultyState(d);
    // Until then, Custom opens on the numbers of the difficulty it replaces.
    if (d === "Custom" && difficulty !== "Custom" && !typed.current) {
      const [low, high] = RATING_BANDS[difficulty];
      setMinRatingState(String(low));
      setMaxRatingState(String(high));
    }
    rangeChanged();
  }, [difficulty, rangeChanged]);

  const setMinRating = useCallback((value: string): void => {
    setMinRatingState(value);
    typed.current = true;
    rangeChanged();
  }, [rangeChanged]);

  const setMaxRating = useCallback((value: string): void => {
    setMaxRatingState(value);
    typed.current = true;
    rangeChanged();
  }, [rangeChanged]);

  return { difficulty, minRating, maxRating, puzzle, loading, error, empty, setDifficulty, setMinRating, setMaxRating, deal };
};
