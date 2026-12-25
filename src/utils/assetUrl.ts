/**
 * Resolve public asset paths cleanly across root (/) and subpath deployments (e.g. GitHub Pages /parlor-travel/).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\/+/, '')}`;
}
