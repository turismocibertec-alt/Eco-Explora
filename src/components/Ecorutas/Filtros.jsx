import { useState } from "react"
import { novedadesEcorutas, comunidadesEcorutas } from "../../data/ecorutas"

const rutasDisponibles = [
  ...new Set(novedadesEcorutas.map((item) => item.ruta).filter(Boolean)),
]
const actividadesDisponibles = [
  ...new Set(novedadesEcorutas.map((item) => item.actividad).filter(Boolean)),
]
const regionesDisponibles = [
  ...new Set([
    ...novedadesEcorutas.map((item) => item.region),
    ...comunidadesEcorutas.map((item) => item.region),
  ].filter(Boolean)),
]

function Filtros({ setBusqueda }) {
  const [filtroSeleccionado, setFiltroSeleccionado] = useState("")

  const alCambiar = (e) => {
    const valor = e.target.value
    setFiltroSeleccionado(valor)
    setBusqueda(valor)
  }

  const limpiarTodo = () => {
    setFiltroSeleccionado("")
    setBusqueda("")
  }

  return (
    <section className="filtros" aria-label="Filtros de búsqueda">
      <div className="grupo-selects">
        {/* Rutas */}
        <select
          name="Rutas"
          className="filtro"
          value={filtroSeleccionado}
          onChange={alCambiar}
          aria-label="Filtrar por Ruta"
        >
          <option value="">Seleccionar Ruta...</option>
          {rutasDisponibles.map((ruta) => (
            <option key={ruta} value={ruta}>
              {ruta}
            </option>
          ))}
        </select>

        {/* Actividades */}
        <select
          name="Actividades"
          className="filtro"
          value={filtroSeleccionado}
          onChange={alCambiar}
          aria-label="Filtrar por Actividad o Deporte"
        >
          <option value="">Actividades / Deportes</option>
          {actividadesDisponibles.map((actividad) => (
            <option key={actividad} value={actividad}>
              {actividad}
            </option>
          ))}
        </select>

        {/* Regiones */}
        <select
          name="Naturaleza"
          className="filtro"
          value={filtroSeleccionado}
          onChange={alCambiar}
          aria-label="Filtrar por Región"
        >
          <option value="">Regiones</option>
          {regionesDisponibles.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className="btn-filtros"
        onClick={limpiarTodo}
      >
        Limpiar Filtros
      </button>
    </section>
  )
}

export default Filtros