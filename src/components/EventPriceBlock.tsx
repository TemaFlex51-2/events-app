import type { ReactNode } from "react";
import type { Event } from "../interfaces/Event";

interface EventPriceBlockProps {
    event: Event;
    className?: string;
}

export function EventPriceBlock({ event, className }: EventPriceBlockProps) {
    const isFree = event.price === 0 && event.special_price === 0;
    const hasDiscount =
        event.special_price < event.price && event.price > 0;

    const wrap = (node: ReactNode) => (
        <div className={className}>{node}</div>
    );

    if (isFree) {
        return wrap(
            <span className="event-card__price event-card__price--free">
                Бесплатно
            </span>,
        );
    }

    if (hasDiscount) {
        return wrap(
            <>
                <span className="event-card__price-old">
                    {event.price.toLocaleString("ru-RU")} ₽
                </span>
                <span className="event-card__price-special">
                    {event.special_price.toLocaleString("ru-RU")} ₽
                </span>
            </>,
        );
    }

    return wrap(
        <span className="event-card__price">
            {event.price.toLocaleString("ru-RU")} ₽
        </span>,
    );
}
