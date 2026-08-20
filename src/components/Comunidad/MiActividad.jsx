import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { obtenerExperiencias } from "../../services/dbService"

const MiActividad = ({ recargar }) => {
  const { user } = useAuth()
  const [desplegado, setDesplegado] = useState(null)
  const [misPublicaciones, setMisPublicaciones] = useState([])
  const [cargando, setCargando] = useState(true)

  const toggleDesplegable = (seccion) => {
    setDesplegado(desplegado === seccion ? null : seccion)
  }

  // Cargar publicaciones del usuario
  useEffect(() => {
    const cargarMisDatos = async () => {
      if (!user) {
        setCargando(false)
        return
      }

      try {
        const todas = await obtenerExperiencias()
        const propias = todas.filter(
          (exp) =>
            exp.uidAutor === user.uid ||
            exp.userEmail === user.email ||
            exp.autor === user.displayName ||
            exp.autor === user.email?.split("@")[0]
        )
        setMisPublicaciones(propias)
      } catch (error) {
        console.error("Error al cargar la actividad del usuario:", error)
      } finally {
        setCargando(false)
      }
    }

    cargarMisDatos()
  }, [user, recargar])

  const handleGuardarMovimientos = () => {
    alert("¡Tu historial de actividad está sincronizado en tiempo real!")
  }

  // Si no hay sesión
  if (!user) {
    return (
      <div className="mi-actividad-card">
        <h3 className="actividad-titulo">MI ACTIVIDAD</h3>
        <p
          style={{
            color: "#fff",
            fontSize: "0.9rem",
            textAlign: "center",
            padding: "10px",
          }}
        >
          Inicia sesión para ver tu historial de publicaciones y métricas en la
          comunidad.
        </p>
      </div>
    )
  }

  return (
    <div className="mi-actividad-card">
      <h3 className="actividad-titulo">MI ACTIVIDAD</h3>

      <div className="actividad-menu">
        {/* Mis Publicaciones */}
        <button
          type="button"
          className="btn-actividad-opcion"
          onClick={() => toggleDesplegable("reseñas")}
        >
          Mis Publicaciones {desplegado === "reseñas" ? "▲" : "▼"}
        </button>
        {desplegado === "reseñas" && (
          <div style={estiloDesplegable}>
            {cargando ? (
              <p>Cargando datos...</p>
            ) : (
              <>
                <p>
                  • Has publicado{" "}
                  <strong>{misPublicaciones.length} experiencias</strong>.
                </p>
                {misPublicaciones.length > 0 && (
                  <p>
                    • Última ruta publicada:{" "}
                    <strong>
                      {misPublicaciones[0].ruta || misPublicaciones[0].titulo}
                    </strong>
                    .
                  </p>
                )}
              </>
            )}
          </div>
        )}

        {/* Mis Rutas */}
        <button
          type="button"
          className="btn-actividad-opcion"
          onClick={() => toggleDesplegable("rutas")}
        >
          Mis Rutas Exploradas {desplegado === "rutas" ? "▲" : "▼"}
        </button>
        {desplegado === "rutas" && (
          <div style={estiloDesplegable}>
            <p>
              • Has registrado la visita a{" "}
              <strong>{misPublicaciones.length} destinos</strong>.
            </p>
          </div>
        )}

        {/* Mi Comunidad */}
        <button
          type="button"
          className="btn-actividad-opcion"
          onClick={() => toggleDesplegable("comunidad")}
        >
          Mi Comunidad {desplegado === "comunidad" ? "▲" : "▼"}
        </button>
        {desplegado === "comunidad" && (
          <div style={estiloDesplegable}>
            <p>
              • Perteneces al grupo <strong>EcoViajeros Perú</strong>.
            </p>
            <p>
              • Cuenta activa: <strong>{user.email}</strong>.
            </p>
          </div>
        )}

        {/* Estado de Cuenta */}
        <button
          type="button"
          className="btn-actividad-opcion"
          onClick={() => toggleDesplegable("megusta")}
        >
          Estado de Cuenta {desplegado === "megusta" ? "▲" : "▼"}
        </button>
        {desplegado === "megusta" && (
          <div style={estiloDesplegable}>
            <p>• Perfil verificado Activo.</p>
          </div>
        )}
      </div>

      <button
        type="button"
        className="btn-guardar-actividad"
        onClick={handleGuardarMovimientos}
      >
        Sincronizado
      </button>
    </div>
  )
}

const estiloDesplegable = {
  background: "rgba(255, 255, 255, 0.9)",
  borderRadius: "10px",
  padding: "10px 15px",
  color: "#1b3b36",
  fontSize: "0.8rem",
  marginTop: "-5px",
  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
}

export default MiActividad