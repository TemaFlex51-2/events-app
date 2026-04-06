import type {
    CreateEventPayload,
    EventLifecycleStatus,
} from "../services/api/createEvent";

export type EventFormStatus = EventLifecycleStatus;

export const EVENT_FORM_STATUS_OPTIONS: {
    value: EventFormStatus;
    label: string;
}[] = [
    { value: "new", label: "Новое" },
    { value: "published", label: "Опубликовано" },
    { value: "archived", label: "В архиве" },
    { value: "canceled", label: "Отменено" },
];

export function eventFormStatusLabel(status: EventFormStatus): string {
    return (
        EVENT_FORM_STATUS_OPTIONS.find((o) => o.value === status)?.label ??
        status
    );
}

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

/** Поля тела запроса без `status` (создание и общая часть обновления) */
export function buildEventBodyFields(fields: {
    name: string;
    description: string;
    price: number;
    specialPrice: number;
    when: Date;
    location: string;
}): CreateEventPayload {
    return {
        name: fields.name.trim(),
        description: fields.description.trim(),
        price: fields.price,
        special_price: fields.specialPrice,
        date: { $date: fields.when.toISOString() },
        location: fields.location.trim(),
    };
}
