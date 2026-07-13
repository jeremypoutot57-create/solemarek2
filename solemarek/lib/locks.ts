// Any string still carrying a [LOCK marker must never render to a visitor.
export const isLocked = (s: string): boolean => s.includes("[LOCK");
