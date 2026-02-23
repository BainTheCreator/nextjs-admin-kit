import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * RU: Объединяет className-значения и корректно мержит tailwind-классы.
 * EN: Combines className values and merges Tailwind classes safely.
 */
export const cn  = (...inputs: ClassValue[]): string => {
    return twMerge(clsx(...inputs));
}
