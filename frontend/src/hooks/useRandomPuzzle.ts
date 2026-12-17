import { useCallback, useRef, useState } from "react";
import { pickRandom, randomParams } from "../utils/random.ts";
import type { Filter, Puzzle, RandomEmpty, RandomState } from "../utils/constants.ts";

// The Random tab's range and the puzzle it dealt.
// Lives in App so the dealt puzzle survives mode switches.
export const useRandomPuzzle = (solvedIds: ReadonlySet<string>): RandomState => {
  const [difficulty, setDifficultyState] = useState<Filter>("All");
  const [minRating, setMinRatingState] = useState("");
  const [maxRating, setMaxRatingState] = useState("");
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [empty, setEmpty] = useState<RandomEmpty | null>(null);

  // Only the latest deal may write state.
  const requestId = useRef(0);

  const dealFrom = useCallback((d: Filter, min: string, max: string): void => {
    const id = ++requestId.current;
    setLoading(true);
    setError(false);
    const skip = (puzzleId: string) => solvedIds.has(puzzleId) || puzzleId === puzzle?.id;
    pickRandom(randomParams(d, min, max), skip).then((picked) => {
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
  }, [solvedIds, puzzle]);

  const setDifficulty = useCallback((d: Filter): void => {
    setDifficultyState(d);
    setMinRatingState("");
    setMaxRatingState("");
    dealFrom(d, "", "");
  }, [dealFrom]);

  // Typing also supersedes a deal still in flight: its result belongs to the old range.
  const setMinRating = useCallback((value: string): void => {
    setMinRatingState(value);
    setDifficultyState("All");
    setEmpty(null);
    requestId.current++;
    setLoading(false);
  }, []);

  const setMaxRating = useCallback((value: string): void => {
    setMaxRatingState(value);
    setDifficultyState("All");
    setEmpty(null);
    requestId.current++;
    setLoading(false);
  }, []);

  const deal = useCallback((): void => dealFrom(difficulty, minRating, maxRating), [dealFrom, difficulty, minRating, maxRating]);

  return { difficulty, minRating, maxRating, puzzle, loading, error, empty, setDifficulty, setMinRating, setMaxRating, deal };
};
