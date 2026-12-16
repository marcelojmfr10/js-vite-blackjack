import { valorCarta } from "./valor-carta";

/**
 * Suma los puntos de una mano
 * @param cartas Ejemplo: ['10C','AH']
 * @returns el total de puntos
 */
export const sumarPuntos = (cartas: string[]): number =>
  cartas.reduce((total, carta) => total + valorCarta(carta), 0);
