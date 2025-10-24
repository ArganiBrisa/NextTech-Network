import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Modal from "../Modal/Modal";

export default function Lista() {
  const { tipo } = useParams();
  const [datos, setDatos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [seleccionado, setSeleccionado] = useState(null);

  useEffect(() => {
    const key = tipo === "estudiantes" ? "estudiantes" : "empresarios";
    const stored = JSON.parse(localStorage.getItem(key)) || [];
    setDatos(stored);
  }, [tipo]);

  const filtrados = datos.filter((item) =>
    item.nombre?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="lista">
      <h2>Lista de {tipo}</h2>
      <input
        type="text"
        placeholder="Buscar por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {filtrados.length > 0 ? (
        <ul>
          {filtrados.map((item, i) => (
            <li key={i}>
              <strong>{item.nombre}</strong> — {item.interes}
              <button onClick={() => setSeleccionado(item)}>Más información</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No hay registros todavía.</p>
      )}

      {seleccionado && (
        <Modal
          mensaje={`Nombre: ${seleccionado.nombre}\nEmail: ${seleccionado.email}\nInterés: ${seleccionado.interes}`}
          onClose={() => setSeleccionado(null)}
        />
      )}
    </div>
  );
}


