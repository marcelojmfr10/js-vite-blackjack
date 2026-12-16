import { describe, expect, it } from "vitest";
import { turnoComputadora } from "./turno-computadora";

// Las cartas se toman desde el final del deck
describe("turnoComputadora", () => {
  it("pide hasta superar al jugador", () => {
    const deck = ["2C", "9H", "5D", "6S"];

    expect(turnoComputadora(deck, 15)).toEqual(["6S", "5D", "9H"]);
    expect(deck).toEqual(["2C"]);
  });

  it("se detiene al igualar al jugador", () => {
    expect(turnoComputadora(["2C", "5D", "10S"], 15)).toEqual(["10S", "5D"]);
  });

  it("toma una sola carta si el jugador pasó de 21", () => {
    expect(turnoComputadora(["5D", "2S"], 22)).toEqual(["2S"]);
  });

  it("toma una carta si el jugador se detuvo sin cartas", () => {
    expect(turnoComputadora(["5D", "2S"], 0)).toEqual(["2S"]);
  });
});
