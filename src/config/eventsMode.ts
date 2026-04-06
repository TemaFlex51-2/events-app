/**
 * Демо-режим: мок в памяти для списка и create/update.
 * В `.env`: `VITE_USE_MOCK_EVENTS=false` — список и сохранение через API.
 *
 * После смены `.env` перезапустите `vite` (dev) или пересоберите сборку.
 */
function isMockForcedByEnv(): boolean {
    const raw = import.meta.env.VITE_USE_MOCK_EVENTS;
    if (raw === undefined || raw === "") {
        return true;
    }
    const s = String(raw)
        .trim()
        .replace(/^["']|["']$/g, "")
        .toLowerCase();
    if (
        s === "false" ||
        s === "0" ||
        s === "no" ||
        s === "off"
    ) {
        return false;
    }
    return true;
}

export const USE_ONLY_MOCK_EVENTS = isMockForcedByEnv();
