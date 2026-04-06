import type { CreateEventPayload, EventLifecycleStatus } from "./createEvent";
import { apiClient } from "./axiosSettings";

export type UpdateEventPayload = CreateEventPayload & {
    id: string;
    status: EventLifecycleStatus;
    owner_id: number;
};

/**
 * PUT /api/events — текущий `status` обязателен вместе с остальными полями.
 */
export async function updateEvent(
    payload: UpdateEventPayload,
): Promise<unknown> {
    const { data } = await apiClient.put<unknown>("/api/events", payload);
    return data;
}
