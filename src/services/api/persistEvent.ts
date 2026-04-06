import { USE_ONLY_MOCK_EVENTS } from "../../config/eventsMode";
import type { EventFormStatus } from "../../functions/eventForm";
import type { Event } from "../../interfaces/Event";
import {
    mockCreateEvent,
    mockUpdateEvent,
} from "../../mocks/mockEventsService";
import type { CreateEventPayload } from "./createEvent";

export async function persistEvent(
    editing: Event | null,
    body: CreateEventPayload,
    statusForEdit?: EventFormStatus,
): Promise<unknown> {
    if (USE_ONLY_MOCK_EVENTS) {
        if (editing != null && statusForEdit !== undefined) {
            return mockUpdateEvent(editing.id, {
                ...body,
                status: statusForEdit,
                owner_id: editing.owner_id,
            });
        }
        if (editing == null) {
            return mockCreateEvent(body);
        }
    } else if (editing != null && statusForEdit !== undefined) {
        const { updateEvent } = await import("./updateEvent");
        return updateEvent({
            id: editing.id,
            status: statusForEdit,
            owner_id: editing.owner_id,
            ...body,
        });
    } else if (editing == null) {
        const { createEvent } = await import("./createEvent");
        return createEvent(body);
    }

    throw new Error("persistEvent: при редактировании нужен текущий status");
}
