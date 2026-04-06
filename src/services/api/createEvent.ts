import { apiClient } from "./axiosSettings";

/** Дата в формате MongoDB Extended JSON для тела POST/PUT */
export interface CreateEventDateField {
    $date: string;
}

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
    date: CreateEventDateField;
    location: string;
}

export async function createEvent(
    payload: CreateEventPayload,
): Promise<unknown> {
    const { data } = await apiClient.post<unknown>("/api/events", payload);
    return data;
}
