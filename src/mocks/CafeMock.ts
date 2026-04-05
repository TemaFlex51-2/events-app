import type { Event } from "../interfaces/Event";

const CAFE_LOCATION = "Кафе «Страницы», ул. Пушкина, 10";
const MOCK_OWNER_ID = 0;

export const CAFE_EVENTS: Event[] = [
    {
        id: "1",
        name: "Вечер джаза & Кофе",
        description:
            "Живое выступление джаз-бэнда в уютной атмосфере. Специальное кофейное меню и авторские десерты. Начало в 19:00.",
        price: 500,
        special_price: 450,
        date: "2026-04-10",
        location: CAFE_LOCATION,
        owner_id: MOCK_OWNER_ID,
        status: "published",
        clients: [],
    },
    {
        id: "2",
        name: "Мастер-класс: Латте-арт",
        description:
            "Научитесь рисовать узоры на пенке. Всё оборудование и молоко предоставляются. Начало в 11:00.",
        price: 1500,
        special_price: 1200,
        date: "2026-04-12",
        location: CAFE_LOCATION,
        owner_id: MOCK_OWNER_ID,
        status: "published",
    },
    {
        id: "3",
        name: "Книжный клуб «Страницы»",
        description:
            "Обсуждаем роман «Мастер и Маргарита». Чай и выпечка за счёт заведения. Сбор в 18:30.",
        price: 0,
        special_price: 0,
        date: "2026-04-15",
        location: CAFE_LOCATION,
        owner_id: MOCK_OWNER_ID,
        status: "published",
        clients: [1001, 1002],
    },
    {
        id: "4",
        name: "Дегустация крафтового чая",
        description:
            "6 сортов элитного чая из Китая и Индии. Расскажем о правильной заварке и истории сортов. Начало в 16:00.",
        price: 800,
        special_price: 800,
        date: "2026-04-20",
        location: CAFE_LOCATION,
        owner_id: MOCK_OWNER_ID,
        status: "published",
    },
    {
        id: "5",
        name: "Квиз «Угадай мелодию»",
        description:
            "Командная викторина с призами от кафе. Бронь столика обязательна. Старт в 20:00.",
        price: 300,
        special_price: 250,
        date: "2026-04-25",
        location: CAFE_LOCATION,
        owner_id: MOCK_OWNER_ID,
        status: "published",
    },
];
