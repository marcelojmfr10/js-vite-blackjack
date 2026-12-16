/**
 * Determina el resultado de la partida
 * @returns el mensaje para mostrar
 */
export const determinarGanador = (
  puntosJugador: number,
  puntosComputadora: number,
): string => {
  if (puntosComputadora === puntosJugador) return "Nadie gana :(";
  if (puntosJugador > 21) return "Computadora gana";
  if (puntosComputadora > 21) return "Jugador gana";
  return "Computadora gana";
};
