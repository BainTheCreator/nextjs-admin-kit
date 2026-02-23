import { Onest } from "next/font/google";

/**
 * RU: Шрифт Onest.
 * EN: Onest font configuration.
 */
export const onest = Onest({
    subsets: ["latin", "cyrillic"],
    variable: "--font-onest",
    display: "swap",
});
