export const available = (stock: number, wanted: number): boolean => wanted > 0 && wanted <= stock;
