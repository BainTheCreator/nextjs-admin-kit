/**
 * RU: Ожидание заданное количество миллисекунд (для задержек, debounce-тестов и т.д.).
 * EN: Waits for a specified amount of milliseconds.
 * @param ms - миллисекунды
 */
export const sleep = (ms: number): Promise<void> =>
    new Promise((resolve) => setTimeout(resolve, ms));
