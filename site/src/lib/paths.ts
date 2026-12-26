/** Matches `basePath` in next.config.ts (preview at /v2/). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(pathname: string): string {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${BASE_PATH}${path}`;
}