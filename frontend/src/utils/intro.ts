/** Set to "1" once the visitor has pressed Play on the landing page. */
export const INTRO_KEY = "checkmate-intro-v1";

/** Whether this device has already passed the landing page. */
export const introSeen = (): boolean => {
  try {
    return localStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
};

/** Remembers that the landing page was passed. */
export const markIntroSeen = (): void => {
  try {
    localStorage.setItem(INTRO_KEY, "1");
  } catch {
    // Storage unavailable: the landing page will show again next visit.
  }
};

/** The landing page shows only to visitors with no solved puzzles who haven't pressed Play before. */
export const shouldShowLanding = (solvedCount: number): boolean => solvedCount === 0 && !introSeen();
