import { describe, expect, it } from "vitest";
import { pedirCarta } from "./pedir-carta";

describe("pedirCarta", () => {
  it("saca la última carta del deck", () => {
    const deck = ["2C", "KD"];

    expect(pedirCarta(deck)).toBe("KD");
    expect(deck).toEqual(["2C"]);
  });

  it("falla si el deck está vacío", () => {
    expect(() => pedirCarta([])).toThrow("No hay cartas en el deck");
  });
});
