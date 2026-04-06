import { useCallback, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { USE_ONLY_MOCK_EVENTS } from "../config/eventsMode";
import { formatApiError } from "../functions/formatApiError";
import type { Event } from "../interfaces/Event";
import { eventsListQueryKey } from "../queryKeys";
import { fetchEventsList } from "../services/api/fetchEventsList";
import EventCard from "./EventCard";
import { EventDetailOverlay } from "./EventDetailOverlay";
import "../css/EventsPage.css";

interface EventsPageProps {
    onOpenCreate: () => void;
    onEditEvent: (event: Event) => void;
}

const EventsPage = ({ onOpenCreate, onEditEvent }: EventsPageProps) => {
    const [openEvent, setOpenEvent] = useState<Event | null>(null);
    const handleClose = useCallback(() => setOpenEvent(null), []);

    const { data, isPending, isError, error, refetch } = useQuery({
        queryKey: eventsListQueryKey,
        queryFn: fetchEventsList,
    });

    return (
        <main className="events-page events-page--with-fab">
            <div className="events-page__inner">
                <div className="events-page__header-block">
                    <h1 className="events-page__title">Мероприятия</h1>
                    <p className="events-page__subtitle">
                        {USE_ONLY_MOCK_EVENTS
                            ? "Сейчас список из демо-данных (без API)."
                            : "Данные загружаются с сервера."}
                    </p>
                </div>

                {isPending ? (
                    <p className="events-page__state" role="status">
                        Загрузка событий…
                    </p>
                ) : null}

                {isError ? (
                    <div className="events-page__state events-page__state--error">
                        <p>
                            {formatApiError(
                                error,
                                "Не удалось загрузить события",
                            )}
                        </p>
                        <button
                            type="button"
                            className="events-page__retry"
                            onClick={() => void refetch()}
                        >
                            Повторить
                        </button>
                    </div>
                ) : null}

                {!isPending && !isError && data?.length === 0 ? (
                    <p className="events-page__state">Пока нет событий.</p>
                ) : null}

                {!isPending && !isError && data && data.length > 0 ? (
                    <ul className="events-page__list">
                        {data.map((event) => (
                            <li key={event.id} className="events-page__item">
                                <EventCard
                                    event={event}
                                    onOpen={() => setOpenEvent(event)}
                                    onEdit={() => onEditEvent(event)}
                                />
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>

            <button
                type="button"
                className="events-page__fab"
                onClick={onOpenCreate}
            >
                Создать мероприятие
            </button>

            {openEvent ? (
                <EventDetailOverlay
                    event={openEvent}
                    onClose={handleClose}
                />
            ) : null}
        </main>
    );
};

export default EventsPage;
