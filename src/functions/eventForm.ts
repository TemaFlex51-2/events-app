import type { CreateEventPayload } from "../services/api/createEvent";

export type EventFormStatus = CreateEventPayload["status"];

export const EVENT_FORM_STATUS_OPTIONS: {
    value: EventFormStatus;
    label: string;
}[] = [
    { value: "new", label: "Новое" },
    { value: "published", label: "Опубликовано" },
    { value: "archived", label: "В архиве" },
    { value: "canceled", label: "Отменено" },
];

export function toEventFormStatus(raw: string): EventFormStatus {
    if (
        raw === "new" ||
        raw === "published" ||
        raw === "archived" ||
        raw === "canceled"
    ) {
        return raw;
    }
    return "published";
}

export function buildCreateEventPayload(fields: {
    status: EventFormStatus;
    name: string;
    description: string;
    price: number;
    specialPrice: number;
    when: Date;
    location: string;
}): CreateEventPayload {
    return {
        status: fields.status,
        name: fields.name.trim(),
        description: fields.description.trim(),
        price: fields.price,
        special_price: fields.specialPrice,
        date: { $date: fields.when.toISOString() },
        location: fields.location.trim(),
    };
}
