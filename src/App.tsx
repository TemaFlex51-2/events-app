import { useState } from "react";
import CreateEventPage from "./components/CreateEventPage";
import EventsPage from "./components/EventsPage";
import type { Event } from "./interfaces/Event";

type Screen =
    | { mode: "list" }
    | { mode: "form"; editing: Event | null };

const App = () => {
    const [screen, setScreen] = useState<Screen>({ mode: "list" });

    if (screen.mode === "form") {
        return (
            <CreateEventPage
                key={screen.editing?.id ?? "new"}
                onBack={() => setScreen({ mode: "list" })}
                editingEvent={screen.editing}
            />
        );
    }

    return (
        <EventsPage
            onOpenCreate={() => setScreen({ mode: "form", editing: null })}
            onEditEvent={(event) =>
                setScreen({ mode: "form", editing: event })
            }
        />
    );
};

export default App;
