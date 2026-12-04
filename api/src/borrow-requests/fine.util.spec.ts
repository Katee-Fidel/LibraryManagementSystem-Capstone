import { calculateDueDate, calculateFine, daysLate, FINE_PER_DAY } from './fine.util';

describe('fine calculation', () => {
  const due = new Date('2026-01-15T12:00:00Z');

  it('no fine when returned before due date', () => {
    expect(calculateFine(due, new Date('2026-01-14T12:00:00Z'))).toBe(0);
  });

  it('no fine when returned exactly on due date', () => {
    expect(calculateFine(due, due)).toBe(0);
  });

  it('charges one day when a few hours late (ceil)', () => {
    expect(calculateFine(due, new Date('2026-01-15T18:00:00Z'))).toBe(FINE_PER_DAY);
  });

  it('charges per full day late', () => {
    expect(calculateFine(due, new Date('2026-01-20T12:00:00Z'))).toBe(5 * FINE_PER_DAY);
  });

  it('daysLate returns 0 for early return', () => {
    expect(daysLate(due, new Date('2026-01-10T12:00:00Z'))).toBe(0);
  });

  it('due date is 14 days after borrow by default', () => {
    const from = new Date('2026-01-01T00:00:00Z');
    expect(calculateDueDate(from).toISOString()).toBe('2026-01-15T00:00:00.000Z');
  });
});
