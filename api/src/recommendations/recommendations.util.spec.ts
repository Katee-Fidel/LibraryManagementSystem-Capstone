import { buildGenreAffinity, rankCandidates } from './recommendations.util';

describe('recommendations engine', () => {
  it('weights borrowed genres higher than saved genres', () => {
    const affinity = buildGenreAffinity(['fiction'], ['fiction', 'history']);
    expect(affinity.get('fiction')).toBe(3);
    expect(affinity.get('history')).toBe(2);
  });

  it('ranks higher-affinity genres first and excludes zero-score books', () => {
    const affinity = buildGenreAffinity([], ['history']);
    const ranked = rankCandidates(
      [
        { id: 'b1', genreId: 'fiction' },
        { id: 'b2', genreId: 'history' },
      ],
      affinity,
      10,
    );
    expect(ranked.map((r) => r.bookId)).toEqual(['b2']);
  });

  it('breaks ties deterministically by bookId', () => {
    const affinity = buildGenreAffinity([], ['history']);
    const ranked = rankCandidates(
      [
        { id: 'b2', genreId: 'history' },
        { id: 'b1', genreId: 'history' },
      ],
      affinity,
      10,
    );
    expect(ranked.map((r) => r.bookId)).toEqual(['b1', 'b2']);
  });

  it('respects the limit', () => {
    const affinity = buildGenreAffinity([], ['history']);
    const candidates = Array.from({ length: 20 }, (_, i) => ({ id: `b${i}`, genreId: 'history' }));
    expect(rankCandidates(candidates, affinity, 5)).toHaveLength(5);
  });
});
