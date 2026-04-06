import { USE_ONLY_MOCK_EVENTS } from "../../config/eventsMode";
import type { Event } from "../../interfaces/Event";
import { mockListEvents } from "../../mocks/mockEventsService";
import { getEventsList } from "./getEventsList";

export async function fetchEventsList(): Promise<Event[]> {
    if (USE_ONLY_MOCK_EVENTS) {
        return mockListEvents();
    }
    return getEventsList();
}
