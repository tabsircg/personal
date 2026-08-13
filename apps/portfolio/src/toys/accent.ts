export function readToken(
  root: HTMLElement,
  name: string,
  fallback: string,
): string {
  const value = getComputedStyle(root).getPropertyValue(name).trim();
  return value || fallback;
}

export function readAccent(root: HTMLElement): string {
  return readToken(root, "--accent", "#59FFA0");
}
