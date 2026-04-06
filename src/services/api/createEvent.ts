import { apiClient } from "./axiosSettings";

export type EventLifecycleStatus =
    | "new"
    | "published"
    | "archived"
    | "canceled";

/** POST /api/events — без `status` (задаётся на бэкенде) */
export interface CreateEventPayload {
    name: string;
    description: string;
    price: number;
    special_price: number;
    /** ISO-8601, например `2024-10-30T10:00:00.000Z` */
    date: string;
    location: string;
}

export async function createEvent(
    payload: CreateEventPayload,
): Promise<unknown> {
    const { data } = await apiClient.post<unknown>("/api/events", payload);
    return data;
}
