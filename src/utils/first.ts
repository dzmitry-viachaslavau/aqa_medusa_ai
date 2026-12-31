export function first<T>(items: T[], name: string): T {
  const [item] = items
  if (item === undefined) {
    throw new Error(`Expected at least one ${name}, got none`)
  }
  return item
}
