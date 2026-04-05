import type { Event } from "../../interfaces/Event";
import { apiClient } from "./axiosSettings";

export async function getEventsList(): Promise<Event[]> {
    const { data } = await apiClient.get<Event[]>("/api/events");
    return data;
}
