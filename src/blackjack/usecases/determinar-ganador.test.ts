import { describe, expect, it } from "vitest";
import { determinarGanador } from "./determinar-ganador";

describe("determinarGanador", () => {
  it.each([
    [18, 18, "Nadie gana :("],
    [22, 5, "Computadora gana"],
    [18, 25, "Jugador gana"],
    [18, 20, "Computadora gana"],
  ])("jugador %i, computadora %i: %s", (jugador, computadora, mensaje) => {
    expect(determinarGanador(jugador, computadora)).toBe(mensaje);
  });
});
