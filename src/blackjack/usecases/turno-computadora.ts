import { pedirCarta } from "./pedir-carta";
import { sumarPuntos } from "./sumar-puntos";

/**
 * Juega el turno de la computadora: pide cartas hasta igualar o superar
 * al jugador. Si el jugador pasó de 21, toma una sola carta.
 * @param deck se le quitan las cartas tomadas
 * @param puntosMinimos puntos del jugador
 * @returns las cartas de la computadora
 */
export const turnoComputadora = (
  deck: string[],
  puntosMinimos: number,
): string[] => {
  const cartas: string[] = [];

  do {
    cartas.push(pedirCarta(deck));
  } while (puntosMinimos <= 21 && sumarPuntos(cartas) < puntosMinimos);

  return cartas;
};
