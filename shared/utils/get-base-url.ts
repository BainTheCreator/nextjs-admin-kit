/**
 * RU: Возвращает базовый URL приложения (для canonical, og:url, редиректов).
 * EN: Returns the app base URL (for canonical, og:url, redirects).
 * RU: В Next.js на сервере лучше использовать заголовки или NEXT_PUBLIC_VERCEL_URL.
 * EN: In Next.js server context, prefer headers or NEXT_PUBLIC_VERCEL_URL.
 */
export function getBaseUrl(): string {
    if (typeof window !== "undefined") return window.location.origin;
    const env = process.env;
    const protocol = env.VERCEL ? "https" : env.NEXT_PUBLIC_APP_URL?.startsWith("https") ? "https" : "http";
    const host = env.VERCEL_URL ?? env.NEXT_PUBLIC_APP_URL ?? env.NEXT_PUBLIC_VERCEL_URL ?? "localhost:3000";
    return `${protocol}://${host}`;
}
