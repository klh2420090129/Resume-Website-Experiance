/**
 * Resolves a path inside `public/` against Vite's configured `base` URL
 * so assets work identically in local dev (`/`) and GitHub Pages subpaths
 * (`/Resume-Website-Experiance/`).
 */
export function assetUrl(path: string): string {
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

/**
 * Strips Vite's configured `base` prefix from a full browser pathname
 * so route-matching helpers always see app-relative paths (`/systems`, etc.).
 */
export function stripBasePath(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  if (base && pathname.startsWith(base)) {
    const rest = pathname.slice(base.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname;
}
