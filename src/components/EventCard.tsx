import { type Event } from "../interfaces/Event";
import { getEventDateParts } from "../functions/eventDate";
import { EventPriceBlock } from "./EventPriceBlock";
import EventRegisterButton from "./EventRegisterButton";

interface EventCardProps {
    event: Event;
    onOpen: () => void;
    onEdit: () => void;
    onRegister?: (event: Event) => void;
}

const EventCard = ({ event, onOpen, onEdit, onRegister }: EventCardProps) => {
    const { day, month, weekday, year, iso } = getEventDateParts(event.date);

    return (
        <div className="event-card">
            <button
                type="button"
                className="event-card__open"
                onClick={onOpen}
                aria-haspopup="dialog"
                aria-label={`Открыть подробности: ${event.name}`}
            >
                <div className="event-card__open-inner">
                    <time
                        className="event-card__date"
                        dateTime={iso}
                        aria-label={`Дата: ${day} ${month} ${year}, ${weekday}`}
                    >
                        <span className="event-card__date-day">{day}</span>
                        <span className="event-card__date-month">{month}</span>
                        <span className="event-card__date-weekday">{weekday}</span>
                    </time>
                    <div className="event-card__body">
                        <h3 className="event-card__title">{event.name}</h3>
                        <p className="event-card__location">{event.location}</p>
                        <p className="event-card__desc">{event.description}</p>
                        <EventPriceBlock event={event} className="event-card__footer" />
                    </div>
                </div>
            </button>
            <button
                type="button"
                className="event-card__edit"
                onClick={onEdit}
            >
                Редактировать
            </button>
            <EventRegisterButton
                event={event}
                variant="card"
                onRegister={onRegister}
            />
        </div>
    );
};

export default EventCard;
