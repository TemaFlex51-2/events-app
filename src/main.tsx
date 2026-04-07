import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App from "./App.tsx";
import { queryClient } from "./queryClient";
import { login } from "./services/api/login";
import { getInitData } from "./services/webapp/getInitData";

async function tryMaxAutoLogin(): Promise<void> {
    const initData = getInitData();
    if (!initData) {
        return;
    }

    try {
        await login({ initData });
    } catch (error) {
        if (import.meta.env.DEV) {
            console.error("[MAX_LOGIN]", error);
        }
    }
}

void tryMaxAutoLogin();

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    </StrictMode>,
);
