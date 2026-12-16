import { describe, expect, it } from "vitest";
import { blackjackReducer, estadoInicial } from "./blackjack-reducer";
import type { AccionJuego } from "./blackjack-reducer";

const jugar = (deck: string[], ...acciones: AccionJuego["type"][]) =>
  acciones.reduce(
    (estado, type) => blackjackReducer(estado, { type } as AccionJuego),
    blackjackReducer(estadoInicial, { type: "nuevo", deck }),
  );

// Las cartas se toman desde el final del deck
describe("blackjackReducer", () => {
  it("no muta el estado recibido", () => {
    const estado = jugar(["5D", "2S"]);

    const primero = blackjackReducer(estado, { type: "pedir" });
    const segundo = blackjackReducer(estado, { type: "pedir" });

    expect(estado.deck).toEqual(["5D", "2S"]);
    expect(segundo).toEqual(primero);
  });

  it("sigue en curso por debajo de 21", () => {
    const estado = jugar(["5D", "KH", "QS"], "pedir", "pedir");

    expect(estado.cartasJugador).toEqual(["QS", "KH"]);
    expect(estado.enCurso).toBe(true);
    expect(estado.resultado).toBeNull();
  });

  it("termina al llegar a 21", () => {
    const estado = jugar(["5D", "9C", "8C", "AH", "KS"], "pedir", "pedir");

    expect(estado.enCurso).toBe(false);
    expect(estado.cartasComputadora).toEqual(["8C", "9C", "5D"]);
    expect(estado.resultado).toBe("Jugador gana");
  });

  it("termina al pasar de 21", () => {
    const estado = jugar(["3C", "AH", "AS"], "pedir", "pedir");

    expect(estado.cartasComputadora).toEqual(["3C"]);
    expect(estado.resultado).toBe("Computadora gana");
  });

  it("ignora pedir y detener sin partida en curso", () => {
    expect(blackjackReducer(estadoInicial, { type: "pedir" })).toBe(
      estadoInicial,
    );
    expect(blackjackReducer(estadoInicial, { type: "detener" })).toBe(
      estadoInicial,
    );
  });

  it("reinicia la partida", () => {
    const terminado = jugar(["5D", "KS", "QS"], "pedir", "detener");
    const nuevo = blackjackReducer(terminado, { type: "nuevo", deck: ["2C"] });

    expect(nuevo).toEqual({ ...estadoInicial, deck: ["2C"], enCurso: true });
  });
});
