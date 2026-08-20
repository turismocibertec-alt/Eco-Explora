import React, { useEffect, useState } from "react"
import {
  obtenerExperiencias,
  deletePublicacion,
} from "../../services/dbService"
import { useAuth } from "../../context/AuthContext"
import { comunidadesEcorutas } from "../../data/ecorutas"

function Experiencias({ recargar }) {
  const [lista, setLista] = useState([])
  const [mostrarTodos, setMostrarTodos] = useState(false)
  const [busqueda, setBusqueda] = useState("")
  const [filtroUbicacion, setFiltroUbicacion] = useState("Todas")
  const { user } = useAuth()

  // Imágenes de respaldo
  const fotosPorDefecto = [
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  ]

  const opcionesUbicacion = Array.from(
    new Set(
      (comunidadesEcorutas || [])
        .map((item) =>
          (item.region || item.ubicacion || item.departamento || "").trim(),
        )
        .filter(Boolean),
    ),
  )

  const cargarDatos = async () => {
    try {
      const data = await obtenerExperiencias()
      if (data) setLista(data)
    } catch (error) {
      console.error("Error cargando experiencias:", error)
    }
  }

  useEffect(() => {
    cargarDatos()
  }, [recargar])

  const handleDelete = async (id) => {
    if (!window.confirm("¿Deseas eliminar esta publicación?")) return
    try {
      console.log("ID que se intenta eliminar:", id)
      await deletePublicacion(id)
      console.log("updateDoc terminó correctamente")
      const datosActualizados = await obtenerExperiencias()
      console.log("Experiencias después de eliminar:", datosActualizados)
      setLista(datosActualizados)
    } catch (error) {
      console.error("ERROR AL ELIMINAR:", error)
      alert("No se pudo eliminar la publicación.")
    }
  }

  const listaEnriquecida = lista.map((item) => {
    const tituloLimpio = (item.titulo || item.ruta || "").trim().toLowerCase()

    // Búsqueda
    const ecoruta = comunidadesEcorutas?.find((e) => {
      const nombreEcoruta = (e.titulo || e.nombre || "").trim().toLowerCase()
      return (
        nombreEcoruta === tituloLimpio ||
        nombreEcoruta.includes(tituloLimpio) ||
        tituloLimpio.includes(nombreEcoruta)
      )
    })

    const ubicacionResuelto =
      item.region ||
      item.ubicacion ||
      item.departamento ||
      ecoruta?.region ||
      ecoruta?.ubicacion ||
      ecoruta?.departamento ||
      ""

    const imagenResuelta =
      item.img || item.imagenUrl || ecoruta?.img || ecoruta?.imagen

    return {
      ...item,
      ubicacionFinal: ubicacionResuelto.trim(),
      imagenFinal: imagenResuelta,
    }
  })

  // Filtros
  const listaFiltrada = listaEnriquecida.filter((item) => {
    const coincideTexto =
      (item.titulo || "").toLowerCase().includes(busqueda.toLowerCase()) ||
      (item.descripcion || "").toLowerCase().includes(busqueda.toLowerCase())

    const coincideUbicacion =
      filtroUbicacion === "Todas" ||
      item.ubicacionFinal.toLowerCase() === filtroUbicacion.toLowerCase()

    return coincideTexto && coincideUbicacion
  })

  const experienciasVisibles = mostrarTodos
    ? listaFiltrada
    : listaFiltrada.slice(0, 3)

  return (
    <div className="destacados-container">
      <h3 className="destacados-titulo">Experiencias de la Comunidad</h3>

      <div className="filtros-superiores">
        <input
          type="text"
          placeholder="Buscar por nombre o lugar..."
          className="input-buscar-filtro"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select
          className="select-filtro"
          value={filtroUbicacion}
          onChange={(e) => setFiltroUbicacion(e.target.value)}
        >
          <option value="Todas">Todas las Ubicaciones</option>
          {opcionesUbicacion.map((lugar, index) => (
            <option key={index} value={lugar}>
              {lugar}
            </option>
          ))}
        </select>
      </div>

      <div className="cards-grid">
        {experienciasVisibles.length > 0 ? (
          experienciasVisibles.map((item, idx) => {
            const esMio =
              user &&
              (user.uid === item.uidAutor || user.email === item.userEmail)
            const srcImagen =
              item.imagenFinal || fotosPorDefecto[idx % fotosPorDefecto.length]

            return (
              <article key={item.id} className="card-experiencia">
                <div
                  style={{
                    width: "100%",
                    height: "160px",
                    overflow: "hidden",
                    borderRadius: "10px 10px 0 0",
                  }}
                >
                  <img
                    src={srcImagen}
                    alt={item.titulo}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                    onError={(e) => {
                      e.target.src =
                        fotosPorDefecto[idx % fotosPorDefecto.length]
                    }}
                  />
                </div>
                <div style={{ padding: "12px" }}>
                  <h4>{item.titulo}</h4>
                  <p>{item.descripcion}</p>
                  <div className="card-footer">
                    <div className="mini-avatar"></div>
                    <span>Por: {item.autor || "Anónimo"}</span>
                    {esMio && (
                      <button
                        className="btn-borrar-nota"
                        onClick={() => handleDelete(item.id)}
                        style={{ marginLeft: "auto", fontSize: "0.7rem" }}
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )
          })
        ) : (
          <p
            style={{
              gridColumn: "1 / -1",
              color: "#666",
              fontSize: "0.9rem",
              textAlign: "center",
              padding: "20px",
            }}
          >
            No se encontraron experiencias con los filtros seleccionados.
          </p>
        )}
      </div>

      <div className="footer-acciones">
        <div className="pildoras-tags">
          <span className="tag-pildora">🌿 Rutas Populares</span>
        </div>
        {listaFiltrada.length > 3 && (
          <button
            className="btn-ver-mas"
            onClick={() => setMostrarTodos(!mostrarTodos)}
          >
            {mostrarTodos ? "Ver menos ▲" : "Ver más ▾"}
          </button>
        )}
      </div>
    </div>
  )
}

export default Experiencias
