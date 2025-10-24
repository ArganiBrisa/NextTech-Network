import { Link } from "react-router-dom";
import Comentario from "../Comentario";

export default function Inicio() {
  return (
    <>
    <div>
          <div className="inicio">
      <h2>Bienvenido a Conexión EDU-EMP</h2>
      <p>Conecta estudiantes con empresarios de forma fácil y rápida.</p>

      <div className="botones">
        <Link to="/formulario/estudiantes" className="btn">Soy Estudiante</Link>
        <Link to="/formulario/empresarios" className="btn">Soy Empresario</Link>
      </div>
    </div>
      <Comentario />
    </div>
    </>
  );
}

