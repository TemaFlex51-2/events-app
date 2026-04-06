/** Сумма в рублях с разрядами для ru-RU */
export function formatRubles(amount: number): string {
    return `${amount.toLocaleString("ru-RU")} ₽`;
}
