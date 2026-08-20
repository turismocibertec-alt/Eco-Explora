import { NavLink, Link } from "react-router-dom"
import { enlacesNavegaciones } from "../data/enlacesNavegaciones"
import logo from "../img/LOGO1.png"
import { useAuth } from "../context/AuthContext"
import { logoutUser } from "../services/authService"

function BarraNavegacion() {
  const { user } = useAuth()

  const handleLogout = async () => {
    try {
      await logoutUser()
    } catch (error) {
      console.error("Error al cerrar sesión:", error)
    }
  }

  return (
    <header className="cabecera">
      <Link
        to="/"
        className="bloque-logo"
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img src={logo} alt="Logo Eco Explora" className="logo-img" />
        <div className="texto-logo">
          <h1>ECO EXPLORA</h1>
          <p>Explora la naturaleza</p>
        </div>
      </Link>

      <nav className="menu">
        {enlacesNavegaciones.map((enlace) => (
          <NavLink
            key={enlace.id}
            to={enlace.ruta}
            className={({ isActive }) => (isActive ? "activo" : "")}
          >
            {enlace.name}
          </NavLink>
        ))}
      </nav>

      {user && (
        <div
          className="usuario-acciones"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginLeft: "15px",
          }}
        >
          <span style={{ fontSize: "0.9rem" }}>{user.email}</span>
          <button
            onClick={handleLogout}
            className="btn-logout"
            style={{ padding: "5px 10px", backgroundColor:"#16a34a", border:"#16a34a", cursor: "pointer" }}
          >
            Cerrar Sesión
          </button>
        </div>
      )}
    </header>
  )
}

export default BarraNavegacion
