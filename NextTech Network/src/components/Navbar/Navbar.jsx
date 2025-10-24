import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="sectionLogo">
        <img src="public/img/icon/pompompuro.jpg" alt=""  id="logo"/>
        <h1 className="tituloLogo"> Next Tech Network</h1>
      </div>
      <div className="links">
        <Link to="/"> <img src="public/img/icon/home.jpg" alt="estudiante" className="iconHome" /></Link>
        <Link to="/lista/estudiantes"><img src="public/img/icon/estudiante.jpg" alt="estudiante" className="iconEstudiante"/></Link>
        <Link to="/lista/empresarios"><img src="public/img/icon/empresa.jpg" alt="empresario" className="iconEmpresario"/></Link>
      </div>
    </nav>
  );
}

