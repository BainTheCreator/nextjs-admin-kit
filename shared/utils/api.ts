import axios from "axios";

/**
 * RU: Базовый API-клиент. baseURL из NEXT_PUBLIC_API_HOST.
 * EN: Base API client. Uses NEXT_PUBLIC_API_HOST as baseURL.
 */
export const $api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_HOST,
});
