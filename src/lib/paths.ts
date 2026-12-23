/**
 * Base path for assets. Empty when the site is served from the domain root.
 * Set NEXT_PUBLIC_BASE_PATH (e.g. '/my-repo') when deploying under a sub-path like GitHub Pages.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * Get the full path for an asset
 * @param path - The asset path (e.g., '/hero/avatar.webp')
 * @returns The full path with basePath if needed
 */
export function assetPath(path: string): string {
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${BASE_PATH}/${cleanPath}`;
}
