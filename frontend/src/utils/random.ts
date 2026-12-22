import { api } from "../api";
import { firstUnskipped } from "./daily";
import type { Puzzle, RandomEmpty, RandomPick } from "./constants";

/** Random draws to try before walking the list for an unskipped puzzle. */
export const RANDOM_TRIES = 5;

/**
 * Query params for the random route: none for All, a difficulty alone, or for Custom each rating box that holds a number
 * (whole part only, clamped to 0–1000000 so exponent or very long input can't reach the server as an out-of-range integer).
 */
export const randomParams = (difficulty: RandomPick, minRating: string, maxRating: string): Record<string, string | number> => {
  if (difficulty === "All") return {};
  if (difficulty !== "Custom") return { difficulty };
  const params: Record<string, string | number> = {};
  for (const [key, text] of [["min_rating", minRating], ["max_rating", maxRating]] as const) {
    const trimmed = text.trim();
    if (trimmed !== "" && Number.isFinite(Number(trimmed))) params[key] = Math.min(Math.max(Math.trunc(Number(trimmed)), 0), 1000000);
  }
  return params;
};

/**
 * A random puzzle in the range that `skip` allows: re-draws a few times, then walks the list.
 * `'none'` means the range holds no puzzles at all; `'exhausted'` means `skip` rules out every one.
 */
export const pickRandom = async (params: Record<string, string | number>, skip: (id: string) => boolean): Promise<Puzzle | RandomEmpty> => {
  for (let i = 0; i < RANDOM_TRIES; i++) {
    try {
      const { data } = await api.get<Puzzle>("/puzzles/random", { params });
      if (!skip(data.id)) return data;
    } catch (err) {
      if ((err as { response?: { status?: number } } | null)?.response?.status === 404) return "none";
      throw err;
    }
  }
  return (await firstUnskipped(params, skip)) ?? "exhausted";
};
