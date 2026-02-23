/**
 * RU: Собирает объект из URLSearchParams (для useSearchParams(), request.url и т.д.).
 * EN: Builds an object from URLSearchParams (for useSearchParams(), request.url, etc.).
 * @param searchParams - URLSearchParams или строка query
 */
export function searchParamsToObject(
    searchParams: URLSearchParams | string
): Record<string, string> {
    const params = typeof searchParams === "string"
        ? new URLSearchParams(searchParams)
        : searchParams;
    const obj: Record<string, string> = {};
    params.forEach((value, key) => {
        obj[key] = value;
    });
    return obj;
}

/**
 * RU: Собирает query-строку из объекта (без ведущего «?»).
 * EN: Builds a query string from an object (without leading `?`).
 * RU: Для ссылки: `pathname + (objectToSearchParams(p) ? "?" + objectToSearchParams(p) : "")`
 * EN: For links: `pathname + (objectToSearchParams(p) ? "?" + objectToSearchParams(p) : "")`
 */
export function objectToSearchParams(params: Record<string, string | number | boolean | undefined>): string {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== "") {
            search.set(key, String(value));
        }
    }
    return search.toString();
}
