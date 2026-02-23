/**
 * RU: Обрезает строку до заданной длины с многоточием.
 * EN: Truncates a string to a given length and appends ellipsis.
 * @param text - строка
 * @param maxLength - максимальная длина (включая «...»)
 * @param suffix - окончание (по умолчанию «...»)
 */
export function truncate(
    text: string,
    maxLength: number,
    suffix: string = "..."
): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength - suffix.length) + suffix;
}
