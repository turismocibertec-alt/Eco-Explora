import { useState, useEffect } from "react"
import { novedadesEcorutas } from "../../data/ecorutas"
import b1 from "../../img/EcoRutas-icon-0.png"

function MapaNovedades({ busqueda = "" }) {
  const [indice, setIndice] = useState(0)

  useEffect(() => {
    setIndice(0)
  }, [busqueda])

  const listaFiltrada = novedadesEcorutas.filter((item) => {
    const texto = busqueda.toLowerCase().trim()
    if (!texto) return true
    return (
      item.ruta?.toLowerCase().includes(texto) ||
      item.actividad?.toLowerCase().includes(texto) ||
      item.region?.toLowerCase().includes(texto)
    )
  })

  const total = listaFiltrada.length
  const novedadActual = listaFiltrada[indice]

  const siguiente = () => setIndice((prev) => (prev + 1 < total ? prev + 1 : 0))
  const anterior = () => setIndice((prev) => (prev - 1 >= 0 ? prev - 1 : total - 1))

  return (
    <section className="mapa-novedades" aria-label="Mapa interactivo y Novedades">
      <article className="mapa">
        <div className="mapa-icon">
          <img className="icon" src={b1} alt="" aria-hidden="true" />
          <h2>Explorar el mapa</h2>
        </div>
        <iframe
          title="Mapa de EcoRutas Perú"
          src="https://www.google.com/maps/d/u/0/embed?mid=1kuatqJcbi2w2v5eylHwU298D5J_6rpU&ehbc=2E312F&noprof=1"
          width="100%"
          height="480"
          style={{ border: 0 }}
          loading="lazy"
        ></iframe>
      </article>

      <article className="tarjetaMapa">
        <h2>NOVEDADES</h2>

        {novedadActual ? (
          <div className="contenidoNovedad">
            <img 
              src={novedadActual.img} 
              alt={novedadActual.actividad || "Novedad EcoRutas"} 
            />
            <div className="infoNovedades">
              <h3>
                {novedadActual.actividad?.toUpperCase()} {novedadActual.ruta && `(${novedadActual.ruta})`}
              </h3>
              <p>{novedadActual.descripcion}</p>
              
              <h3>¿DÓNDE Y A QUÉ HORA SE CELEBRA?</h3>
              <p>
                <strong>Región:</strong> {novedadActual.region}
              </p>
              {novedadActual.hora && (
                <p>
                  <strong>Hora:</strong> {novedadActual.hora}
                </p>
              )}

              {novedadActual.recomendacion && (
                <>
                  <h3>RECOMENDACIONES:</h3>
                  <ul>
                    <li>{novedadActual.recomendacion}</li>
                  </ul>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="infoNovedades sin-resultados">
            <p>No se encontraron novedades que coincidan con tu búsqueda.</p>
          </div>
        )}

        {total > 1 && (
          <div className="er-carrusel-contenedor" aria-label="Navegación de novedades">
            <button type="button" className="flecha" onClick={anterior} aria-label="Novedad anterior">
              ◀
            </button>
            <span>
              {indice + 1} de {total}
            </span>
            <button type="button" className="flecha" onClick={siguiente} aria-label="Siguiente novedad">
              ▶
            </button>
          </div>
        )}
      </article>
    </section>
  )
}

export default MapaNovedades