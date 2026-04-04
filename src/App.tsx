import { useState, useMemo } from 'react'

// ─── Моковые данные ───────────────────────────────────────────────
const CAFE_EVENTS = [
    {
        id: 1,
        title: "Вечер джаза & Кофе",
        date: "2026-04-10",
        time: "19:00",
        category: "Музыка",
        description: "Живое выступление джаз-бэнда в уютной атмосфере. Специальное кофейное меню и авторские десерты.",
        price: 500,
        spotsLeft: 12,
        spotsTotal: 40,
        emoji: "🎷",
    },
    {
        id: 2,
        title: "Мастер-класс: Латте-арт",
        date: "2026-04-12",
        time: "11:00",
        category: "Мастер-класс",
        description: "Научитесь рисовать узоры на пенке. Всё оборудование и молоко предоставляются.",
        price: 1500,
        spotsLeft: 0,
        spotsTotal: 10,
        emoji: "☕",
    },
    {
        id: 3,
        title: "Книжный клуб «Страницы»",
        date: "2026-04-15",
        time: "18:30",
        category: "Клуб",
        description: "Обсуждаем роман «Мастер и Маргарита». Чай и выпечка за счёт заведения.",
        price: 0,
        spotsLeft: 5,
        spotsTotal: 20,
        emoji: "📚",
    },
    {
        id: 4,
        title: "Дегустация крафтового чая",
        date: "2026-04-20",
        time: "16:00",
        category: "Дегустация",
        description: "6 сортов элитного чая из Китая и Индии. Расскажем о правильной заварке и истории сортов.",
        price: 800,
        spotsLeft: 8,
        spotsTotal: 15,
        emoji: "🍵",
    },
    {
        id: 5,
        title: "Квиз «Угадай мелодию»",
        date: "2026-04-25",
        time: "20:00",
        category: "Игры",
        description: "Командная викторина с призами от кафе. Бронь столика обязательна.",
        price: 300,
        spotsLeft: 22,
        spotsTotal: 50,
        emoji: "🎤",
    },
];

// ─── Вспомогательные функции ──────────────────────────────────────
function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function getStatus(event) {
    const now = new Date();
    const eventDate = new Date(`${event.date}T${event.time}`);
    if (eventDate < now) return { text: "Завершено", color: "#94a3b8" };
    if (event.spotsLeft === 0) return { text: "Мест нет", color: "#ef4444" };
    if (event.spotsLeft <= event.spotsTotal * 0.2) return { text: "Мало мест", color: "#f59e0b" };
    return { text: "Идёт запись", color: "#10b981" };
}

function formatPrice(price) {
    return price === 0 ? "Бесплатно" : `${price} ₽`;
}

// ─── Стили ────────────────────────────────────────────────────────
const styles = {
    page: {
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #f8fafc, #e2e8f0)",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        padding: "2rem 1rem",
        color: "#0f172a",
    },
    container: { maxWidth: 1100, margin: "0 auto" },
    header: { textAlign: "center", marginBottom: "2rem" },
    title: { fontSize: "2rem", fontWeight: 800, margin: 0, color: "#1e293b" },
    subtitle: { color: "#64748b", marginTop: "0.5rem" },

    controls: {
        display: "flex",
        flexWrap: "wrap",
        gap: "1rem",
        marginBottom: "2rem",
        alignItems: "center",
    },
    search: {
        flex: "1 1 250px",
        padding: "0.75rem 1rem",
        borderRadius: 10,
        border: "1px solid #cbd5e1",
        background: "#fff",
        fontSize: "1rem",
        outline: "none",
    },
    chips: { display: "flex", gap: "0.5rem", flexWrap: "wrap" },
    chip: (active) => ({
        padding: "0.4rem 1rem",
        borderRadius: 999,
        border: active ? "2px solid #6366f1" : "2px solid #cbd5e1",
        background: active ? "#e0e7ff" : "#fff",
        color: active ? "#4f46e5" : "#475569",
        cursor: "pointer",
        fontSize: "0.85rem",
        fontWeight: 600,
    }),

    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "1.5rem",
    },
    card: {
        background: "#fff",
        borderRadius: 14,
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        overflow: "hidden",
        transition: "transform 0.2s, box-shadow 0.2s",
        border: "1px solid #e2e8f0",
        display: "flex",
        flexDirection: "column",
    },
    cardTop: {
        padding: "1.25rem 1.25rem 0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    emoji: { fontSize: "2rem" },
    badge: (color) => ({
        fontSize: "0.7rem",
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: 0.5,
        color,
        background: `${color}18`,
        padding: "0.25rem 0.6rem",
        borderRadius: 6,
        border: `1px solid ${color}33`,
    }),
    cardBody: { padding: "0 1.25rem 1.25rem", flex: 1, display: "flex", flexDirection: "column" },
    cardTitle: { fontSize: "1.2rem", fontWeight: 700, margin: "0.5rem 0 0.25rem" },
    cardMeta: { fontSize: "0.85rem", color: "#64748b", marginBottom: "0.5rem" },
    cardDesc: { fontSize: "0.9rem", color: "#475569", lineHeight: 1.5, margin: "0 0 1rem" },
    cardFooter: {
        marginTop: "auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderTop: "1px solid #f1f5f9",
        paddingTop: "1rem",
    },
    price: { fontSize: "1.1rem", fontWeight: 700, color: "#059669" },
    btn: (disabled) => ({
        padding: "0.5rem 1rem",
        borderRadius: 8,
        border: "none",
        background: disabled ? "#cbd5e1" : "#4f46e5",
        color: disabled ? "#64748b" : "#fff",
        fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        fontSize: "0.85rem",
        transition: "all 0.2s",
    }),
    empty: {
        textAlign: "center",
        padding: "4rem 1rem",
        color: "#64748b",
        gridColumn: "1 / -1",
        background: "#fff",
        borderRadius: 14,
        border: "2px dashed #cbd5e1",
    },
};

// ─── Карточка мероприятия ─────────────────────────────────────────
function EventCard({ event }) {
    const status = getStatus(event);
    const isFull = status.text === "Мест нет" || status.text === "Завершено";

    const handleBook = () => {
        if (!isFull) {
            alert(`✅ Вы успешно зарегистрированы на: ${event.title}\n📅 ${formatDate(event.date)} в ${event.time}`);
        }
    };

    return (
        <div style={styles.card} onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"} onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={styles.cardTop}>
                <span style={styles.emoji}>{event.emoji}</span>
                <span style={styles.badge(status.color)}>{status.text}</span>
            </div>
            <div style={styles.cardBody}>
                <h3 style={styles.cardTitle}>{event.title}</h3>
                <div style={styles.cardMeta}>📅 {formatDate(event.date)} • 🕐 {event.time}</div>
                <p style={styles.cardDesc}>{event.description}</p>
                <div style={styles.cardFooter}>
                    <span style={styles.price}>{formatPrice(event.price)}</span>
                    <button style={styles.btn(isFull)} onClick={handleBook} disabled={isFull}>
                        {isFull ? "Нет мест" : "Забронировать"}
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Главная страница ─────────────────────────────────────────────
export default function CafeEventsPage() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("Все");

    const categories = useMemo(
        () => ["Все", ...new Set(CAFE_EVENTS.map((e) => e.category))],
        []
    );

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        return CAFE_EVENTS.filter(
            (ev) =>
                (category === "Все" || ev.category === category) &&
                (ev.title.toLowerCase().includes(q) || ev.description.toLowerCase().includes(q))
        );
    }, [search, category]);

    return (
        <div style={styles.page}>
            <div style={styles.container}>
                <header style={styles.header}>
                    <h1 style={styles.title}>📅 Мероприятия в кафе</h1>
                    <p style={styles.subtitle}>Выберите событие, забронируйте место и проведите вечер с нами</p>
                </header>

                {/* Фильтры */}
                <div style={styles.controls}>
                    <input
                        type="text"
                        placeholder="Поиск по названию или описанию..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={styles.search}
                    />
                    <div style={styles.chips}>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                style={styles.chip(category === cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Сетка карточек */}
                <div style={styles.grid}>
                    {filtered.length > 0 ? (
                        filtered.map((event) => <EventCard key={event.id} event={event} />)
                    ) : (
                        <div style={styles.empty}>
                            😔 Мероприятий не найдено. Попробуйте изменить параметры поиска.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}