/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** Базовый URL API без завершающего слэша, например https://api.example.com */
    readonly VITE_API_BASE_URL?: string;
    /** `false` — реальный API для событий; иначе мок в памяти */
    readonly VITE_USE_MOCK_EVENTS?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
