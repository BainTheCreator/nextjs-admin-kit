/**
 * RU: Форматирует число как цену с разделителем тысяч (пробел или другой символ).
 * EN: Formats a number as a price with thousand separators.
 * @param value - число или строка
 * @returns строка с разделителями (например "1 000 000")
 */
export const formatPrice = (value: number | string) => {
    if (!value) return "0";
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};
