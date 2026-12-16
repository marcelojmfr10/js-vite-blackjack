import { Controles } from "./blackjack/components/Controles";
import { Mano } from "./blackjack/components/Mano";
import { Resultado } from "./blackjack/components/Resultado";
import { useBlackjack } from "./blackjack/useBlackjack";

export const App = () => {
  const { estado, nuevoJuego, pedir, detener } = useBlackjack();

  return (
    <>
      <header className="titulo">Blackjack</header>

      <Controles
        enCurso={estado.enCurso}
        onNuevo={nuevoJuego}
        onPedir={pedir}
        onDetener={detener}
      />
      <Resultado mensaje={estado.resultado} />

      <Mano
        id="jugador-cartas"
        nombre="Jugador 1"
        cartas={estado.cartasJugador}
      />
      <Mano
        id="computadora-cartas"
        nombre="Computadora"
        cartas={estado.cartasComputadora}
      />
    </>
  );
};
