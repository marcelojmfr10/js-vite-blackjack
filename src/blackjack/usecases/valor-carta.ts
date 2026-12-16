/**
 * Obtener el valor de la carta
 * @param carta Ejemplo: '10C', 'AH'
 * @returns el valor de la carta
 */
export const valorCarta = (carta: string): number => {
  const valor = carta.substring(0, carta.length - 1);
  const numero = Number(valor);
  return isNaN(numero) ? (valor === "A" ? 11 : 10) : numero;
};
