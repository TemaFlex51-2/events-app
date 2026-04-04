import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Event } from "../interfaces/Event";
import { getEventDateParts } from "../functions/eventDate";
import { EventPriceBlock } from "./EventPriceBlock";
import EventRegisterButton from "./EventRegisterButton";

interface EventDetailOverlayProps {
    event: Event;
    onClose: () => void;
    onRegister?: (event: Event) => void;
}

export function EventDetailOverlay({
    event,
    onClose,
    onRegister,
}: EventDetailOverlayProps) {
    const closeRef = useRef<HTMLButtonElement>(null);
    const { day, month, weekday, year } = getEventDateParts(event.date);

    useEffect(() => {
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);

        closeRef.current?.focus();

        return () => {
            document.body.style.overflow = prevOverflow;
            document.removeEventListener("keydown", onKey);
        };
    }, [onClose]);

    return createPortal(
        <div
            className="event-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-overlay-title"
        >
            <div
                className="event-overlay__backdrop"
                aria-hidden="true"
                onClick={onClose}
            />
            <div className="event-overlay__panel">
                <header className="event-overlay__header">
                    <button
                        ref={closeRef}
                        type="button"
                        className="event-overlay__close"
                        aria-label="Закрыть детали события"
                        onClick={onClose}
                    >
                        <span className="event-overlay__close-icon" aria-hidden="true">
                            ×
                        </span>
                    </button>
                </header>

                <time
                    className="event-overlay__date"
                    dateTime={event.date}
                >
                    <span className="event-overlay__date-day">{day}</span>
                    <span className="event-overlay__date-rest">
                        {month} {year}, {weekday}
                    </span>
                </time>

                <div className="event-overlay__content">
                    <h2 id="event-overlay-title" className="event-overlay__title">
                        {event.name}
                    </h2>
                    <p className="event-overlay__location">{event.location}</p>
                    <p className="event-overlay__desc">{event.description}</p>
                    <EventPriceBlock
                        event={event}
                        className="event-overlay__prices"
                    />
                    <EventRegisterButton
                        event={event}
                        variant="overlay"
                        onRegister={onRegister}
                    />
                </div>
            </div>
        </div>,
        document.body,
    );
}
