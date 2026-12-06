/** Resolve a public/ asset path against Vite's `base` (required on GitHub Pages). */
export function asset(path: string): string {
  const normalized = path.replace(/^\//, '')
  return `${import.meta.env.BASE_URL}${normalized}`
}
