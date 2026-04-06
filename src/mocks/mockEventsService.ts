import type { Event } from "../interfaces/Event";
import { sleep } from "../functions/sleep";
import type {
    CreateEventPayload,
    EventLifecycleStatus,
} from "../services/api/createEvent";
import { CAFE_EVENTS } from "./CafeMock";

/** Имитация статуса, который вернул бы сервер после создания */
const MOCK_CREATED_STATUS: EventLifecycleStatus = "published";

let events: Event[] = CAFE_EVENTS.map((e) => ({ ...e }));

export async function mockListEvents(): Promise<Event[]> {
    await sleep(120);
    return events.map((e) => ({ ...e }));
}

export async function mockCreateEvent(
    payload: CreateEventPayload,
): Promise<Event> {
    await sleep(160);
    const ev: Event = {
        id: crypto.randomUUID(),
        name: payload.name,
        description: payload.description,
        price: payload.price,
        special_price: payload.special_price,
        date: payload.date.$date,
        location: payload.location,
        owner_id: 0,
        status: MOCK_CREATED_STATUS,
    };
    events = [...events, ev];
    return ev;
}

export async function mockUpdateEvent(
    id: string,
    payload: CreateEventPayload & {
        status: EventLifecycleStatus;
        owner_id: number;
    },
): Promise<Event> {
    await sleep(160);
    const i = events.findIndex((e) => e.id === id);
    if (i === -1) {
        throw new Error("Событие не найдено");
    }
    const prev = events[i];
    const next: Event = {
        ...prev,
        name: payload.name,
        description: payload.description,
        price: payload.price,
        special_price: payload.special_price,
        date: payload.date.$date,
        location: payload.location,
        status: payload.status,
        owner_id: payload.owner_id,
    };
    events = [...events.slice(0, i), next, ...events.slice(i + 1)];
    return next;
}
