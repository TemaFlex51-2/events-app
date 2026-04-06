import type { ReactNode } from "react";
import type { Event } from "../interfaces/Event";
import { formatRubles } from "../functions/formatPrice";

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
                    {formatRubles(event.price)}
                </span>
                <span className="event-card__price-special">
                    {formatRubles(event.special_price)}
                </span>
            </>,
        );
    }

    return wrap(
        <span className="event-card__price">{formatRubles(event.price)}</span>,
    );
}
