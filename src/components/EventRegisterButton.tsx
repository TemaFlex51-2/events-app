import type { Event } from "../interfaces/Event";

interface EventRegisterButtonProps {
    event: Event;
    variant: "card" | "overlay";
    onRegister?: (event: Event) => void;
}

const EventRegisterButton = ({
    event,
    variant,
    onRegister,
}: EventRegisterButtonProps) => {
    const mod =
        variant === "card"
            ? "event-register-btn--card"
            : "event-register-btn--overlay";

    return (
        <button
            type="button"
            className={`event-register-btn ${mod}`}
            onClick={() => onRegister?.(event)}
        >
            Зарегистрироваться
        </button>
    );
}

export default EventRegisterButton;