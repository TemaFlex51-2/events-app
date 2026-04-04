export const EVENT_MONTHS_SHORT = [
    "янв",
    "фев",
    "мар",
    "апр",
    "мая",
    "июн",
    "июл",
    "авг",
    "сен",
    "окт",
    "ноя",
    "дек",
] as const;

export const EVENT_WEEKDAYS_SHORT = [
    "вс",
    "пн",
    "вт",
    "ср",
    "чт",
    "пт",
    "сб",
] as const;

export function parseEventDate(iso: string): Date {
    return new Date(`${iso}T12:00:00`);
}

export function getEventDateParts(iso: string) {
    const d = parseEventDate(iso);
    return {
        date: d,
        day: d.getDate(),
        month: EVENT_MONTHS_SHORT[d.getMonth()] ?? "",
        weekday: EVENT_WEEKDAYS_SHORT[d.getDay()] ?? "",
        year: d.getFullYear(),
    };
}
