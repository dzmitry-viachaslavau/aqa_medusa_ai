/**
 * Returns the last item of a list.
 *
 * @param items - list to read from
 * @param name - what an item is, used in the error message
 * @throws Error if the list is empty
 */
export function last<T>(items: T[], name: string): T {
  const item = items.at(-1)
  if (item === undefined) {
    throw new Error(`Expected at least one ${name}, got none`)
  }
  return item
}
