// next/image only optimises local files and hosts listed in next.config.ts.
// Content edited in the dashboard may point anywhere, so anything else is
// rendered unoptimised rather than throwing.
export function canOptimize(src: string) {
  return src.startsWith('/') || /^https:\/\/[^/]+\.supabase\.co\//.test(src)
}
