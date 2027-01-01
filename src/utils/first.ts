/**
 * Returns the first item of a list.
 *
 * @param items - list to read from
 * @param name - what an item is, used in the error message
 * @throws Error if the list is empty
 */
export function first<T>(items: T[], name: string): T {
  const [item] = items
  if (item === undefined) {
    throw new Error(`Expected at least one ${name}, got none`)
  }
  return item
}
