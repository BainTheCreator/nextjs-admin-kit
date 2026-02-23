/**
 * RU: Ограничивает число в диапазоне [min, max].
 * EN: Clamps a number into the [min, max] range.
 * @param value - число
 * @param min - минимум
 * @param max - максимум
 */
export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
}
