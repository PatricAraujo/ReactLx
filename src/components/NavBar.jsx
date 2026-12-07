import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function Navbar() {
    return (

        <nav className="navbar navbar-expand-xl navbar-dark bg-dark border-bottom border-secondary sticky-top">
            <div className="container-fluid px-3 px-lg-4">
                <a className="navbar-brand fw-bold me-3" href="#home">
                    ReactEx
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                    aria-controls="mainNavbar"
                    aria-expanded="false"
                    aria-label="Alternar navegação"
                >
                    <span className="navbar-toggler-icon" />
                </button>

                <div className="collapse navbar-collapse" id="mainNavbar">
                    <ul className="navbar-nav align-items-xl-center gap-2 gap-xl-3 ms-auto">
                        <li className="nav-item">
                            <Link className="nav-link text-light" to="/">Homepage</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-light" to="/content">Conteúdo</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-light" to="/courses">Lista de cursos</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-light" to="/initial-content">Conteúdo Inicial</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-light" to="/prendas-natal">Prendas de Natal</Link>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
}