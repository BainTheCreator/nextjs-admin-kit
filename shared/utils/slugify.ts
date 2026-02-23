/**
 * RU: Преобразует строку в URL-slug (для динамических роутов, ЧПУ).
 * EN: Converts a string to a URL slug (for dynamic routes).
 * @param text - исходная строка
 * @returns строка в нижнем регистре, без спецсимволов, пробелы → дефисы
 */
export function slugify(text: string): string {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^\p{L}\p{N}-]/gu, "")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");
}
