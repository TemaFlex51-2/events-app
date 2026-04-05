import type { Event, EventsListResponse } from "../../interfaces/Event";
import { apiClient } from "./axiosSettings";

export async function getEventsList(): Promise<Event[]> {
    const { data } = await apiClient.get<EventsListResponse>("/api/events");
    return data.events_list;
}
