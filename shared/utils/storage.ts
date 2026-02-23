const isClient = typeof window !== "undefined";

/**
 * RU: Безопасное чтение из localStorage (только на клиенте).
 * EN: Safe localStorage read (client only).
 * RU: В Next.js при SSR window недоступен — возвращает null или defaultValue.
 * EN: During Next.js SSR, window is unavailable, so it returns null/defaultValue.
 */
export function getLocalItem<T>(key: string, defaultValue: T | null = null): T | null {
    if (!isClient) return defaultValue;
    try {
        const item = localStorage.getItem(key);
        if (item == null) return defaultValue;
        return JSON.parse(item) as T;
    } catch {
        return defaultValue;
    }
}

/**
 * RU: Безопасная запись в localStorage (только на клиенте).
 * EN: Safe localStorage write (client only).
 */
export function setLocalItem<T>(key: string, value: T): void {
    if (!isClient) return;
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // ignore
    }
}

/**
 * RU: Безопасное чтение из sessionStorage (только на клиенте).
 * EN: Safe sessionStorage read (client only).
 */
export function getSessionItem<T>(key: string, defaultValue: T | null = null): T | null {
    if (!isClient) return defaultValue;
    try {
        const item = sessionStorage.getItem(key);
        if (item == null) return defaultValue;
        return JSON.parse(item) as T;
    } catch {
        return defaultValue;
    }
}

/**
 * RU: Безопасная запись в sessionStorage (только на клиенте).
 * EN: Safe sessionStorage write (client only).
 */
export function setSessionItem<T>(key: string, value: T): void {
    if (!isClient) return;
    try {
        sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
        // ignore
    }
}
