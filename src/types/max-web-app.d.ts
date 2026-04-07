export interface MaxWebApp {
    /** Закодированная строка init data из WebApp контейнера */
    initData: string | null;
}

declare global {
    interface Window {
        WebApp?: MaxWebApp;
    }
}
