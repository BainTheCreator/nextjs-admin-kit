import type { ReactNode } from "react";

/**
 * RU: Разбивает текст на части по совпадению с highlight и возвращает React-элементы
 * RU: с подсветкой (совпадающие части — белые, остальные — серые).
 * RU: Используется в строках админ-таблиц для подсветки результатов поиска.
 * EN: Splits text by highlight matches and returns React nodes with highlighting
 * EN: (matched parts are white, other parts are gray).
 * EN: Used in admin table rows to highlight search results.
 */
export const highlightSearchText = (
    text: string,
    highlight: string,
): ReactNode => {
    if (!highlight.trim()) {
        return <span className="text-white">{text}</span>;
    }
    const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const parts = text.split(new RegExp(`(${escaped})`, "gi"));
    return (
        <span>
            {parts.map((part, i) => {
                const isMatch = part.toLowerCase() === highlight.toLowerCase();
                return (
                    <span
                        key={i}
                        className={isMatch ? "text-white" : "text-gray-500"}
                    >
                        {part}
                    </span>
                );
            })}
        </span>
    );
}
