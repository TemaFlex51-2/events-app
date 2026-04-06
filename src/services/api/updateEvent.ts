import type { CreateEventPayload } from "./createEvent";
import { apiClient } from "./axiosSettings";

export type UpdateEventPayload = CreateEventPayload & { id: string };

/**
 * PUT /api/events — обновление мероприятия (тело с полем id и полями как при создании).
 */
export async function updateEvent(
    payload: UpdateEventPayload,
): Promise<unknown> {
    const { data } = await apiClient.put<unknown>("/api/events", payload);
    return data;
}
