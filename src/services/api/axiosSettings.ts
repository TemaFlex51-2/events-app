import axios, {
    type AxiosError,
    type AxiosInstance,
    type InternalAxiosRequestConfig,
} from "axios";

const AUTH_HEADER = "Authorization";
const TOKEN_STORAGE_KEY = "events_app_auth_token";

/** Токен для Bearer; при отсутствии заголовок не добавляется */
export function getAuthToken(): string | null {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setAuthToken(token: string | null): void {
    if (token) {
        localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
}

function resolveBaseURL(): string {
    const raw = import.meta.env.VITE_API_BASE_URL;
    if (raw == null || raw === "") {
        return "";
    }
    return raw.replace(/\/+$/, "");
}

export const apiClient: AxiosInstance = axios.create({
    baseURL: resolveBaseURL(),
    timeout: 25_000,
    headers: {
        Accept: "application/json",
    },
    paramsSerializer: {
        indexes: null,
    },
});

apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = getAuthToken();
        if (token) {
            config.headers.set(AUTH_HEADER, `Bearer ${token}`);
        }

        const method = config.method?.toUpperCase();
        if (
            method &&
            ["POST", "PUT", "PATCH"].includes(method) &&
            config.data != null &&
            !(config.data instanceof FormData) &&
            !config.headers.has("Content-Type")
        ) {
            config.headers.setContentType("application/json");
        }

        return config;
    },
    (error: AxiosError) => Promise.reject(error),
);

apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        const status = error.response?.status;
        const url = error.config?.url;

        if (import.meta.env.DEV) {
            console.error(
                "[API]",
                status ?? "NO_RESPONSE",
                url ?? error.config?.baseURL,
                error.message,
            );
        }

        if (status === 401) {
            setAuthToken(null);
        }

        return Promise.reject(error);
    },
);
