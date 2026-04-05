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

/** ISO `YYYY-MM-DD` или строка даты HTTP/GMT из API */
export function parseEventDate(raw: string): Date {
    const s = raw.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
        return new Date(`${s}T12:00:00`);
    }
    return new Date(s);
}

export function getEventDateParts(dateStr: string) {
    const d = parseEventDate(dateStr);
    return {
        date: d,
        /** Для атрибута `datetime` у `<time>` */
        iso: d.toISOString(),
        day: d.getDate(),
        month: EVENT_MONTHS_SHORT[d.getMonth()] ?? "",
        weekday: EVENT_WEEKDAYS_SHORT[d.getDay()] ?? "",
        year: d.getFullYear(),
    };
}
