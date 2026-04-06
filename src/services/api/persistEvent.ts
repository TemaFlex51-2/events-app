import { USE_ONLY_MOCK_EVENTS } from "../../config/eventsMode";
import type { Event } from "../../interfaces/Event";
import {
    mockCreateEvent,
    mockUpdateEvent,
} from "../../mocks/mockEventsService";
import type { CreateEventPayload } from "./createEvent";

export async function persistEvent(
    editing: Event | null,
    payload: CreateEventPayload,
): Promise<unknown> {
    if (USE_ONLY_MOCK_EVENTS) {
        if (editing) {
            return mockUpdateEvent(editing.id, payload);
        }
        return mockCreateEvent(payload);
    }
    if (editing) {
        const { updateEvent } = await import("./updateEvent");
        return updateEvent({ id: editing.id, ...payload });
    }
    const { createEvent } = await import("./createEvent");
    return createEvent(payload);
}
