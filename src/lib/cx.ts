/**
 * Tiny class-name joiner. Filters out falsy values so conditional classes
 * read cleanly: cx(styles.card, isActive && styles.active).
 */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}
