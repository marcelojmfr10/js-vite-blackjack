interface Props {
  enCurso: boolean;
  onNuevo: () => void;
  onPedir: () => void;
  onDetener: () => void;
}

export const Controles = ({ enCurso, onNuevo, onPedir, onDetener }: Props) => (
  <div className="row mt-2">
    <div id="divBotones" className="col text-center">
      <button type="button" className="btn btn-danger" onClick={onNuevo}>
        Nuevo Juego
      </button>{" "}
      <button
        type="button"
        className="btn btn-primary"
        disabled={!enCurso}
        onClick={onPedir}
      >
        Pedir Carta
      </button>{" "}
      <button
        type="button"
        className="btn btn-primary"
        disabled={!enCurso}
        onClick={onDetener}
      >
        Detener
      </button>
    </div>
  </div>
);
