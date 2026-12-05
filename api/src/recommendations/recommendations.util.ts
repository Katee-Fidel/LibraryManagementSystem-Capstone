export interface GenreSignal {
  genreId: string;
  weight: number;
}

export interface ScoredBook {
  bookId: string;
  genreId: string;
  score: number;
}

/**
 * Build a genre-affinity map from a user's engagement signals.
 * Borrow history is weighted higher than reading-list saves because it is a
 * stronger expression of interest.
 */
export function buildGenreAffinity(
  readingListGenreIds: string[],
  borrowedGenreIds: string[],
): Map<string, number> {
  const affinity = new Map<string, number>();
  const add = (genreId: string, weight: number) => {
    affinity.set(genreId, (affinity.get(genreId) ?? 0) + weight);
  };
  readingListGenreIds.forEach((g) => add(g, 1));
  borrowedGenreIds.forEach((g) => add(g, 2));
  return affinity;
}

/**
 * Score candidate books by the user's genre affinity and return the top N,
 * highest score first. Ties break by bookId for deterministic output.
 */
export function rankCandidates(
  candidates: { id: string; genreId: string }[],
  affinity: Map<string, number>,
  limit: number,
): ScoredBook[] {
  return candidates
    .map((b) => ({ bookId: b.id, genreId: b.genreId, score: affinity.get(b.genreId) ?? 0 }))
    .filter((b) => b.score > 0)
    .sort((a, b) => b.score - a.score || a.bookId.localeCompare(b.bookId))
    .slice(0, limit);
}
