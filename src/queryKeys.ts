import { USE_ONLY_MOCK_EVENTS } from "./config/eventsMode";

export const eventsQueryKey = ["events"] as const;

/** Ключ списка с учётом источника (мок / API), чтобы кэш не смешивался */
export const eventsListQueryKey = [
    ...eventsQueryKey,
    USE_ONLY_MOCK_EVENTS,
] as const;
