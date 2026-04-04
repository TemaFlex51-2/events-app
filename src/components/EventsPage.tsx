import { useCallback, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Event } from "../interfaces/Event";
import { getEventsList } from "../services/api/getEventsList";
import EventCard from "./EventCard";
import { EventDetailOverlay } from "./EventDetailOverlay";
import "../css/EventsPage.css";

const eventsQueryKey = ["events"] as const;

const EventsPage = () => {
    const [openEvent, setOpenEvent] = useState<Event | null>(null);
    const handleClose = useCallback(() => setOpenEvent(null), []);

    const { data, isPending, isError, error, refetch } = useQuery({
        queryKey: eventsQueryKey,
        queryFn: getEventsList,
    });

    return (
        <main className="events-page">
            <div className="events-page__inner">
                <h1 className="events-page__title">События в кафе</h1>
                <p className="events-page__subtitle">
                    Концерты, мастер-классы и встречи — бронируйте места заранее.
                </p>

                {isPending ? (
                    <p className="events-page__state" role="status">
                        Загрузка событий…
                    </p>
                ) : null}

                {isError ? (
                    <div className="events-page__state events-page__state--error">
                        <p>
                            Не удалось загрузить события
                            {error instanceof Error ? `: ${error.message}` : "."}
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
                                />
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>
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
