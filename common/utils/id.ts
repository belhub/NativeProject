export function createId(seed: string): string {
  return `${Date.now()}-${seed}-${Math.random().toString(16).slice(2)}`;
}
