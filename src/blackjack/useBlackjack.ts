import { useReducer } from "react";
import { blackjackReducer, estadoInicial } from "./blackjack-reducer";
import { crearDeck } from "./usecases";

const tipos = ["C", "D", "H", "S"];
const especiales = ["A", "J", "Q", "K"];

export const useBlackjack = () => {
  const [estado, dispatch] = useReducer(blackjackReducer, estadoInicial);

  return {
    estado,
    // El deck se baraja aquí porque el reducer debe ser puro
    nuevoJuego: () =>
      dispatch({ type: "nuevo", deck: crearDeck(tipos, especiales) }),
    pedir: () => dispatch({ type: "pedir" }),
    detener: () => dispatch({ type: "detener" }),
  };
};
