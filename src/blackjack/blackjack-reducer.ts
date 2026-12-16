import {
  determinarGanador,
  pedirCarta,
  sumarPuntos,
  turnoComputadora,
} from "./usecases";

export interface EstadoJuego {
  deck: string[];
  cartasJugador: string[];
  cartasComputadora: string[];
  enCurso: boolean;
  resultado: string | null;
}

export type AccionJuego =
  | { type: "nuevo"; deck: string[] }
  | { type: "pedir" }
  | { type: "detener" };

export const estadoInicial: EstadoJuego = {
  deck: [],
  cartasJugador: [],
  cartasComputadora: [],
  enCurso: false,
  resultado: null,
};

const terminarPartida = (estado: EstadoJuego): EstadoJuego => {
  const deck = [...estado.deck];
  const puntosJugador = sumarPuntos(estado.cartasJugador);
  const cartasComputadora = turnoComputadora(deck, puntosJugador);

  return {
    ...estado,
    deck,
    cartasComputadora,
    enCurso: false,
    resultado: determinarGanador(puntosJugador, sumarPuntos(cartasComputadora)),
  };
};

// Debe ser puro: StrictMode lo ejecuta dos veces. Los casos de uso quitan
// cartas del deck recibido, por eso siempre se les pasa una copia.
export const blackjackReducer = (
  estado: EstadoJuego,
  accion: AccionJuego,
): EstadoJuego => {
  if (accion.type === "nuevo") {
    return { ...estadoInicial, deck: accion.deck, enCurso: true };
  }

  if (!estado.enCurso) return estado;

  if (accion.type === "detener") return terminarPartida(estado);

  const deck = [...estado.deck];
  const cartasJugador = [...estado.cartasJugador, pedirCarta(deck)];
  const siguiente = { ...estado, deck, cartasJugador };

  return sumarPuntos(cartasJugador) >= 21
    ? terminarPartida(siguiente)
    : siguiente;
};
