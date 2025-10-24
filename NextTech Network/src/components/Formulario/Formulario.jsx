import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "../Modal/Modal";

export default function Formulario() {
  const { tipo } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Guardar datos localmente
    const key = tipo === "estudiantes" ? "estudiantes" : "empresarios";
    const prevData = JSON.parse(localStorage.getItem(key)) || [];
    localStorage.setItem(key, JSON.stringify([...prevData, formData]));

    setShowModal(true);

    setTimeout(() => {
      setShowModal(false);
      navigate(`/lista/${tipo}`);
    }, 2000);
  };

  return (
    <div className="formulario">
      <h2>Formulario paratipo</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="nombre" placeholder="Nombre" onChange={handleChange} required />
        <input type="text" name="email" placeholder="Correo electrónico" onChange={handleChange} required />
        <input type="text" name="interes" placeholder="Área de interés o empresa" onChange={handleChange} required />
        <button type="submit">Enviar</button>
      </form>

      {showModal && <Modal mensaje="¡Datos enviados con éxito!" />}
    </div>
  );
}


