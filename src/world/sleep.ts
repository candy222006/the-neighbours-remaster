/** Number of four-period world steps needed to wake on the next morning. */
export function getPeriodsUntilMorning(periodIndex: number): number {
  if (!Number.isInteger(periodIndex) || periodIndex < 2 || periodIndex > 3) return 0;
  return 4 - periodIndex;
}
