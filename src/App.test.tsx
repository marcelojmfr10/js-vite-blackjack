// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { crearDeck } from "./blackjack/usecases/crear-deck";

vi.mock("./blackjack/usecases/crear-deck", () => ({ crearDeck: vi.fn() }));

// Las cartas se reparten en el orden indicado
const repartir = (...cartas: string[]) =>
  vi.mocked(crearDeck).mockReturnValue([...cartas].reverse());

const boton = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name });
const pulsar = (name: string) => fireEvent.click(boton(name));
const cartas = () =>
  screen.queryAllByRole("img").map((img) => img.getAttribute("alt"));
const titulos = () =>
  screen.getAllByRole("heading").map((titulo) => titulo.textContent);
const resultado = () => screen.getByRole("status").textContent;

describe("App", () => {
  beforeEach(() => {
    render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });
  afterEach(cleanup);

  it("empieza sin partida", () => {
    expect(boton("Nuevo Juego").disabled).toBe(false);
    expect(boton("Pedir Carta").disabled).toBe(true);
    expect(boton("Detener").disabled).toBe(true);
    expect(titulos()).toEqual(["Jugador 1 - 0", "Computadora - 0"]);
  });

  it("reparte una sola carta por clic", () => {
    repartir("10C", "5D", "2H");
    pulsar("Nuevo Juego");
    pulsar("Pedir Carta");

    expect(cartas()).toEqual(["10C"]);
    expect(screen.getByAltText("10C").getAttribute("src")).toMatch(
      /assets\/cartas\/10C\.png$/,
    );

    pulsar("Pedir Carta");

    expect(cartas()).toEqual(["10C", "5D"]);
    expect(titulos()).toEqual(["Jugador 1 - 15", "Computadora - 0"]);
    expect(resultado()).toBe("");
  });

  it("pierde al pasar de 21", () => {
    repartir("10C", "5D", "KH", "2S", "3S");
    pulsar("Nuevo Juego");
    pulsar("Pedir Carta");
    pulsar("Pedir Carta");
    pulsar("Pedir Carta");

    expect(titulos()).toEqual(["Jugador 1 - 25", "Computadora - 2"]);
    expect(resultado()).toBe("Computadora gana");
    expect(boton("Pedir Carta").disabled).toBe(true);
    expect(boton("Detener").disabled).toBe(true);
  });

  it("pasa el turno al llegar a 21", () => {
    repartir("AC", "KD", "10H", "6S", "9C");
    pulsar("Nuevo Juego");
    pulsar("Pedir Carta");
    pulsar("Pedir Carta");

    expect(titulos()).toEqual(["Jugador 1 - 21", "Computadora - 25"]);
    expect(resultado()).toBe("Jugador gana");
  });

  it("empata al detenerse con los mismos puntos", () => {
    repartir("10C", "KD");
    pulsar("Nuevo Juego");
    pulsar("Pedir Carta");
    pulsar("Detener");

    expect(titulos()).toEqual(["Jugador 1 - 10", "Computadora - 10"]);
    expect(resultado()).toBe("Nadie gana :(");
  });

  it("limpia la mesa con un nuevo juego", () => {
    repartir("10C", "KD");
    pulsar("Nuevo Juego");
    pulsar("Pedir Carta");
    pulsar("Detener");
    pulsar("Nuevo Juego");

    expect(cartas()).toEqual([]);
    expect(titulos()).toEqual(["Jugador 1 - 0", "Computadora - 0"]);
    expect(resultado()).toBe("");
    expect(boton("Pedir Carta").disabled).toBe(false);
  });
});
