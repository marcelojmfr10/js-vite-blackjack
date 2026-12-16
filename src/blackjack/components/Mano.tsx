import { sumarPuntos } from "../usecases";

interface Props {
  id: string;
  nombre: string;
  cartas: string[];
}

export const Mano = ({ id, nombre, cartas }: Props) => (
  <div className="row container mt-2">
    <div className="col">
      <h1>
        {nombre} - <small>{sumarPuntos(cartas)}</small>
      </h1>
      <div id={id} className="divCartas">
        {cartas.map((carta) => (
          <img
            key={carta}
            className="carta"
            src={`${import.meta.env.BASE_URL}assets/cartas/${carta}.png`}
            alt={carta}
          />
        ))}
      </div>
    </div>
  </div>
);
