/**
 * Берем initData из MAX WebApp SDK.
 * Возвращает null, если страница открыта не в контейнере WebApp.
 */
export function getInitData(): string | null {
    return window.WebApp?.initData ?? null;
}
