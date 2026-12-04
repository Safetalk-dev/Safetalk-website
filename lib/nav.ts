export function sectionHref(pathname: string | null, hash: string): string {
  return pathname === "/" ? `#${hash}` : `/#${hash}`;
}
