import axios from "axios";

/**
 * RU: HTTP-клиент для запросов к административному API.
 * EN: HTTP client for administrative API requests.
 */
export const $apiAdmin = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_API_HOST}/admin`,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true 
});

$apiAdmin.interceptors.response.use(
    (config) => config,
    async (error) => {
        const originalRequest = error.config;

        if (error.config.url && error.config.url.includes('/login')) {
            throw error;
        }

        // Если пришел 401 (Unauthorized) и это НЕ логин
        if (error.response?.status === 401 && error.config && !error.config._isRetry) {
            originalRequest._isRetry = true;
            
            if (typeof window !== 'undefined') {
                if (window.location.pathname !== '/admin/auth') {
                    window.location.href = '/admin/auth';
                }
            }
        }
        
        throw error;
    }
)
