import _ from "underscore";

// export const miNombre = 'Marcelo';

/**
 * Esta función crea un nuevo deck
 * @param tiposDeCarta Ejemplo: ['C','D','H','S']
 * @param tiposEspeciales Ejemplo: ['A','J','Q','K']
 * @returns retorna un nuevo deck de cartas
 */
export const crearDeck = (
  tiposDeCarta: string[],
  tiposEspeciales: string[],
): string[] => {
  if (!tiposDeCarta || tiposDeCarta.length === 0)
    throw new Error("tiposDeCarta es obligatorio como un arreglo de string");

  if (!tiposEspeciales || tiposEspeciales.length === 0)
    throw new Error("tiposEspeciales es obligatorio como un arreglo de string");

  const deck: string[] = [];
  for (let i = 2; i <= 10; i++) {
    //deck.push(i+'C');
    for (const tipo of tiposDeCarta) {
      deck.push(i + tipo);
    }
  }

  for (const tipo of tiposDeCarta) {
    for (const especial of tiposEspeciales) {
      deck.push(especial + tipo);
    }
  }

  return _.shuffle(deck);
};

// export default crearDeck;
