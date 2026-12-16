import { describe, expect, it } from "vitest";
import { sumarPuntos } from "./sumar-puntos";

describe("sumarPuntos", () => {
  it("una mano vacía vale 0", () => {
    expect(sumarPuntos([])).toBe(0);
  });

  it("suma cada carta y el As siempre vale 11", () => {
    expect(sumarPuntos(["10C", "AH", "AS", "2D"])).toBe(34);
  });
});
