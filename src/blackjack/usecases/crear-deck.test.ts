import { describe, expect, it } from "vitest";
import { crearDeck } from "./crear-deck";

const tipos = ["C", "D", "H", "S"];
const especiales = ["A", "J", "Q", "K"];

describe("crearDeck", () => {
  it("crea 52 cartas únicas", () => {
    const deck = crearDeck(tipos, especiales);

    expect(deck).toHaveLength(52);
    expect(new Set(deck).size).toBe(52);
    expect(deck).toEqual(expect.arrayContaining(["2C", "10S", "AH", "KD"]));
  });

  it("exige los tipos de carta", () => {
    expect(() => crearDeck([], especiales)).toThrow(
      "tiposDeCarta es obligatorio",
    );
  });

  it("exige los tipos especiales", () => {
    expect(() => crearDeck(tipos, [])).toThrow("tiposEspeciales es obligatorio");
  });
});
