/** Одно событие в ответе API (элемент `events_list`) */
export interface Event {
    id: string;
    name: string;
    description: string;
    price: number;
    special_price: number;
    /** Дата в формате HTTP (например `Fri, 10 Apr 2026 10:00:00 GMT`) или ISO `YYYY-MM-DD` */
    date: string;
    location: string;
    owner_id: number;
    status: string;
    /** Зарегистрированные клиенты; поле может отсутствовать */
    clients?: number[];
}

/** Тело ответа GET списка событий */
export interface EventsListResponse {
    count: number;
    events_list: Event[];
}
