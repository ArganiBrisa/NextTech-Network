import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Inicio from "./components/Inicio/Inicio";
import Formulario from "./components/Formulario/Formulario";
import Lista from "./components/Lista/Lista";

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/formulario/:tipo" element={<Formulario />} />
          <Route path="/lista/:tipo" element={<Lista />} />

          {/* Rutas rápidas */}
          <Route path="/estudiantes" element={<Navigate to="/lista/estudiantes" replace />} />
          <Route path="/empresarios" element={<Navigate to="/lista/empresarios" replace />} />

          {/* Ruta comodín */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
