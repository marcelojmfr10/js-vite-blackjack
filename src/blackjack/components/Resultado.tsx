interface Props {
  mensaje: string | null;
}

// El contenedor siempre existe para que los lectores de pantalla
// anuncien el mensaje cuando aparece
export const Resultado = ({ mensaje }: Props) => (
  <div role="status" className="container mt-2 text-center">
    {mensaje && <div className="alert alert-info mb-0">{mensaje}</div>}
  </div>
);
