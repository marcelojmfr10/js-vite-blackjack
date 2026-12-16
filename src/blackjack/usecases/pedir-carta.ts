/**
 * Esta función permite tomar una carta
 * @param deck es un arreglo de string; se le quita la carta tomada
 * @returns retorna la carta del deck
 */
export const pedirCarta = (deck: string[]): string => {
  const carta = deck.pop();

  if (carta === undefined) {
    throw new Error("No hay cartas en el deck");
  }

  return carta;
};
