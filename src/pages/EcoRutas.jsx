import { useState } from "react"
import Hero from "../components/Ecorutas/Hero"
import Filtros from "../components/Ecorutas/Filtros"
import MapaNovedades from "../components/Ecorutas/MapaNovedades"
import SeccionIndicaciones from "../components/Ecorutas/SeccionIndicaciones"
import SeccionRecomendaciones from "../components/Ecorutas/SeccionRecomendaciones"
import { comunidadesEcorutas, indicacionesEcorutas } from "../data/ecorutas"
import "../styles/ecorutas.css"

function EcoRutas() {
  const [busqueda, setBusqueda] = useState("")

  return (
    <main className="principal">
      <Hero setBusqueda={setBusqueda} />
      <Filtros setBusqueda={setBusqueda} />
      <MapaNovedades busqueda={busqueda} />

      <section className="info-destino">
        <SeccionIndicaciones
          id="indicaciones"
          titulo="A tener en cuenta..."
          indicaciones={indicacionesEcorutas}
        />
        <SeccionRecomendaciones
          id="recomendaciones"
          titulo="DESTINOS RECOMENDADOS"
          rutas={comunidadesEcorutas}
        />
      </section>
    </main>
  )
}

export default EcoRutas
