import { apiClient } from "./axiosSettings";

export interface RegisterToEventPayload {
    eventId: string;
    name?: string;
    email?: string;
    phone?: string;
}

export interface RegisterToEventResponse {
    ok: boolean;
    registrationId?: string;
    message?: string;
}

/**
 * POST /events/:eventId/register — регистрация на событие.
 * Тело и ответ можно подогнать под контракт API.
 */
export async function registerToEvent(
    payload: RegisterToEventPayload,
): Promise<RegisterToEventResponse> {
    const { eventId, ...body } = payload;
    const { data } = await apiClient.post<RegisterToEventResponse>(
        `/events/${encodeURIComponent(eventId)}/register`,
        body,
    );
    return data;
}
