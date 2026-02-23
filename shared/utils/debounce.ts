/**
 * RU: Откладывает вызов функции до истечения паузы после последнего вызова.
 * EN: Delays function execution until after the last call pause.
 * @param fn - функция
 * @param ms - задержка в мс
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
    fn: T,
    ms: number
): (...args: Parameters<T>) => void {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    return (...args: Parameters<T>) => {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            fn(...args);
            timeoutId = null;
        }, ms);
    };
}
