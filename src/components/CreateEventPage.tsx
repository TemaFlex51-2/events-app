import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { USE_ONLY_MOCK_EVENTS } from "../config/eventsMode";
import {
    formatDateForDatetimeLocalInput,
    parseEventDate,
} from "../functions/eventDate";
import {
    buildEventBodyFields,
    eventFormStatusLabel,
    toEventFormStatus,
} from "../functions/eventForm";
import { formatApiError } from "../functions/formatApiError";
import type { CreateEventPayload } from "../services/api/createEvent";
import { eventsQueryKey as eventsInvalidationKey } from "../queryKeys";
import type { Event } from "../interfaces/Event";
import { persistEvent } from "../services/api/persistEvent";
import "../css/CreateEventPage.css";

interface CreateEventPageProps {
    onBack: () => void;
    editingEvent: Event | null;
}

const CreateEventPage = ({ onBack, editingEvent }: CreateEventPageProps) => {
    const queryClient = useQueryClient();
    const isEdit = editingEvent != null;

    const defaultDt = formatDateForDatetimeLocalInput(new Date());

    const lockedEditStatus = isEdit
        ? toEventFormStatus(editingEvent.status)
        : null;

    const [name, setName] = useState(() => editingEvent?.name ?? "");
    const [description, setDescription] = useState(
        () => editingEvent?.description ?? "",
    );
    const [price, setPrice] = useState(() =>
        editingEvent != null ? String(editingEvent.price) : "0",
    );
    const [specialPrice, setSpecialPrice] = useState(() =>
        editingEvent != null ? String(editingEvent.special_price) : "0",
    );
    const [dateLocal, setDateLocal] = useState(() =>
        editingEvent
            ? formatDateForDatetimeLocalInput(
                parseEventDate(editingEvent.date),
            )
            : defaultDt,
    );
    const [location, setLocation] = useState(
        () => editingEvent?.location ?? "",
    );

    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const goBack = useCallback(() => {
        setSuccessMessage(null);
        onBack();
    }, [onBack]);

    const SUCCESS_TOAST_MS = 2200;

    useEffect(() => {
        if (successMessage == null) return;
        const id = window.setTimeout(() => {
            goBack();
        }, SUCCESS_TOAST_MS);
        return () => window.clearTimeout(id);
    }, [successMessage, goBack]);

    const mutation = useMutation({
        mutationFn: (payload: CreateEventPayload) =>
            persistEvent(
                editingEvent,
                payload,
                lockedEditStatus ?? undefined,
            ),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: eventsInvalidationKey,
            });
            setSuccessMessage(
                isEdit
                    ? "Изменения сохранены"
                    : "Мероприятие успешно создано",
            );
        },
    });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const priceN = Number(price);
        const specialN = Number(specialPrice);
        const when = new Date(dateLocal);
        if (Number.isNaN(when.getTime())) {
            return;
        }

        const body = buildEventBodyFields({
            name,
            description,
            price: priceN,
            specialPrice: specialN,
            when,
            location,
        });

        mutation.mutate(body);
    };

    const submitErrorFallback = isEdit
        ? "Не удалось сохранить изменения"
        : "Не удалось создать мероприятие";

    return (
        <main className="create-event-page">
            <div className="create-event-page__inner">
                <header className="create-event-page__header">
                    <button
                        type="button"
                        className="create-event-page__back"
                        onClick={goBack}
                    >
                        ← К мероприятиям
                    </button>
                    <h1 className="create-event-page__title">
                        {isEdit
                            ? "Редактировать мероприятие"
                            : "Новое мероприятие"}
                    </h1>
                    <p className="create-event-page__lead">
                        {USE_ONLY_MOCK_EVENTS
                            ? "Изменения сохраняются локально в демо-режиме."
                            : "Данные отправляются на сервер."}
                    </p>
                </header>

                <form
                    className="create-event-form"
                    onSubmit={handleSubmit}
                    noValidate
                >
                    {isEdit && lockedEditStatus != null ? (
                        <div className="create-event-form__field">
                            <span className="create-event-form__label">
                                Статус
                            </span>
                            <div className="create-event-form__readonly">
                                {eventFormStatusLabel(lockedEditStatus)}
                            </div>
                        </div>
                    ) : null}

                    <label className="create-event-form__field">
                        <span className="create-event-form__label">Название</span>
                        <input
                            className="create-event-form__input"
                            type="text"
                            value={name}
                            onChange={(ev) => setName(ev.target.value)}
                            required
                            autoComplete="off"
                            placeholder="Например: Открытая лекция"
                        />
                    </label>

                    <label className="create-event-form__field">
                        <span className="create-event-form__label">
                            Описание
                        </span>
                        <textarea
                            className="create-event-form__textarea"
                            value={description}
                            onChange={(ev) => setDescription(ev.target.value)}
                            rows={4}
                            placeholder="Очень познавательное описание"
                        />
                    </label>

                    <label className="create-event-form__field">
                        <span className="create-event-form__label">Локация</span>
                        <input
                            className="create-event-form__input"
                            type="text"
                            value={location}
                            onChange={(ev) => setLocation(ev.target.value)}
                            required
                            placeholder="Адрес или «Онлайн»"
                        />
                    </label>

                    <div className="create-event-form__row">
                        <label className="create-event-form__field">
                            <span className="create-event-form__label">
                                Дата и время
                            </span>
                            <input
                                className="create-event-form__input"
                                type="datetime-local"
                                value={dateLocal}
                                onChange={(ev) => setDateLocal(ev.target.value)}
                                required
                            />
                        </label>
                    </div>

                    <div className="create-event-form__row create-event-form__row--prices">
                        <label className="create-event-form__field">
                            <span className="create-event-form__label">
                                Цена, ₽
                            </span>
                            <input
                                className="create-event-form__input"
                                type="number"
                                inputMode="numeric"
                                min={0}
                                step={1}
                                value={price}
                                onChange={(ev) => setPrice(ev.target.value)}
                                required
                            />
                        </label>
                        <label className="create-event-form__field">
                            <span className="create-event-form__label">
                                Акция, ₽
                            </span>
                            <input
                                className="create-event-form__input"
                                type="number"
                                inputMode="numeric"
                                min={0}
                                step={1}
                                value={specialPrice}
                                onChange={(ev) =>
                                    setSpecialPrice(ev.target.value)
                                }
                                required
                            />
                        </label>
                    </div>

                    {mutation.isError ? (
                        <p
                            className="create-event-form__error"
                            role="alert"
                        >
                            {formatApiError(
                                mutation.error,
                                submitErrorFallback,
                            )}
                        </p>
                    ) : null}

                    <button
                        type="submit"
                        className="create-event-form__submit"
                        disabled={
                            mutation.isPending || successMessage != null
                        }
                    >
                        {mutation.isPending
                            ? "Отправка…"
                            : isEdit
                                ? "Сохранить"
                                : "Создать мероприятие"}
                    </button>
                </form>
            </div>

            {successMessage ? (
                <div
                    className="create-event-success-toast"
                    role="status"
                    aria-live="polite"
                >
                    {successMessage}
                </div>
            ) : null}
        </main>
    );
};

export default CreateEventPage;
