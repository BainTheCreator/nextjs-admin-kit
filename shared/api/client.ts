import type { AxiosRequestConfig } from "axios";
import { $api, $apiAdmin } from "@/shared/utils";

/**
 * RU: Нормализует заголовки из fetch-формата к формату Axios.
 * EN: Normalizes headers from fetch format to Axios format.
 * RU: Поддерживает `Headers`, массив пар и plain object.
 * EN: Supports `Headers`, tuple arrays, and plain objects.
 */
const normalizeHeaders = (
    headers?: HeadersInit,
): AxiosRequestConfig["headers"] | undefined => {
    if (!headers) return undefined;

    if (headers instanceof Headers) {
        return Object.fromEntries(headers.entries());
    }

    if (Array.isArray(headers)) {
        return Object.fromEntries(headers);
    }

    return headers;
};

/**
 * RU: Универсальный mutator для Orval и ручных вызовов.
 * EN: Universal mutator for Orval and manual API calls.
 *
 * RU: Поддерживает оба формата вызова:
 * EN: Supports both call styles:
 * - `(url, RequestInit)` — fetch style
 * - `(AxiosRequestConfig)` — axios style
 *
 * RU: Если URL начинается с `/api/admin` или `/admin`, запрос уходит через `$apiAdmin`,
 * RU: иначе через `$api`. Для admin-запросов префикс нормализуется, чтобы не дублировать
 * RU: базовый путь `admin` в `baseURL`.
 * EN: If URL starts with `/api/admin` or `/admin`, request goes through `$apiAdmin`,
 * EN: otherwise through `$api`. For admin requests, the prefix is normalized to avoid
 * EN: duplicating the `admin` base path in `baseURL`.
 *
 * @template T Тип возвращаемых данных ответа.
 * @param urlOrConfig URL строки или полный axios-конфиг.
 * @param options Дополнительные параметры запроса (fetch/axios-формат).
 * @returns Promise с распарсенными данными ответа (`response.data`).
 */
export const customInstance = <T>(
    urlOrConfig: string | AxiosRequestConfig,
    options?: RequestInit | AxiosRequestConfig,
): Promise<T> => {
    const config: AxiosRequestConfig =
        typeof urlOrConfig === "string"
            ? {
                  url: urlOrConfig,
                  method: (options as RequestInit | undefined)?.method as
                      | AxiosRequestConfig["method"]
                      | undefined,
                  headers: normalizeHeaders(
                      (options as RequestInit | undefined)?.headers,
                  ),
                  data: (options as RequestInit | undefined)?.body as unknown,
                  signal:
                      (options as RequestInit | undefined)?.signal ?? undefined,
              }
            : {
                  ...urlOrConfig,
                  ...(options as AxiosRequestConfig | undefined),
              };

    const rawUrl = config.url ?? "";
    const isAdmin =
        rawUrl.startsWith("/api/admin") || rawUrl.startsWith("/admin");

    const normalizedUrl = isAdmin
        ? rawUrl.replace(/^\/api\/admin/, "").replace(/^\/admin/, "")
        : rawUrl;

    const client = isAdmin ? $apiAdmin : $api;

    return client({
        ...config,
        url: normalizedUrl,
    }).then((res) => res.data);
};
