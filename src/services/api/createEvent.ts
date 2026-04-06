import { apiClient } from "./axiosSettings";

/** Дата в формате MongoDB Extended JSON для тела POST */
export interface CreateEventDateField {
    $date: string;
}

export interface CreateEventPayload {
    status: 'new' | 'published' | 'archived' | 'canceled';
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
