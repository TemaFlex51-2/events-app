import { isAxiosError } from "axios";

export function formatApiError(e: unknown, fallback: string): string {
    if (isAxiosError(e)) {
        const data = e.response?.data;
        if (data != null && typeof data === "object" && "message" in data) {
            const msg = String((data as { message: unknown }).message);
            if (msg) return msg;
        }
        if (typeof data === "string" && data) return data;
        if (e.message) return e.message;
        return fallback;
    }
    if (e instanceof Error && e.message) return e.message;
    return fallback;
}
