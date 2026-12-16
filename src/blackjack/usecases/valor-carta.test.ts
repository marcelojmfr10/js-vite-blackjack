import { describe, expect, it } from "vitest";
import { valorCarta } from "./valor-carta";

describe("valorCarta", () => {
  it.each([
    ["2C", 2],
    ["9H", 9],
    ["10S", 10],
    ["JD", 10],
    ["QC", 10],
    ["KH", 10],
    ["AS", 11],
  ])("%s vale %i", (carta, valor) => {
    expect(valorCarta(carta)).toBe(valor);
  });
});
