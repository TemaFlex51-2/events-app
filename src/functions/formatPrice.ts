export const formatPrice = (price: number): string => {
    return price === 0 ? "Бесплатно" : `${price} ₽`;
};