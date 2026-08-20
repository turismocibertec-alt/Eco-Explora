import { useState } from "react"

function SeccionRecomendaciones({ id = "recomendaciones", titulo, rutas = [] }) {
  const [indice, setIndice] = useState(0)
  const totalRutas = rutas.length

  if (!totalRutas) return null

  const tarjetasPorPagina = 3
  const totalPaginas = Math.ceil(totalRutas / tarjetasPorPagina)
  const paginaActual = Math.floor(indice / tarjetasPorPagina)

  const siguiente = () => {
    if (indice + tarjetasPorPagina < totalRutas) {
      setIndice(indice + tarjetasPorPagina)
    } else {
      setIndice(0)
    }
  }

  const anterior = () => {
    if (indice - tarjetasPorPagina >= 0) {
      setIndice(indice - tarjetasPorPagina)
    } else {
      setIndice((totalPaginas - 1) * tarjetasPorPagina)
    }
  }

  const rutasVisibles = rutas.slice(indice, indice + tarjetasPorPagina)

  return (
    <article className="recomendaciones" id={id}>
      <h2>{titulo}</h2>

      <div className="er-carrusel-contenedor">
        {totalRutas > tarjetasPorPagina && (
          <button type="button" className="flecha" onClick={anterior} aria-label="Ver anteriores destinos">
            ◀
          </button>
        )}

        <div className="tarjetaRutas">
          {rutasVisibles.map((ruta, idx) => (
            <div className="card" key={ruta.id || idx}>
              <img src={ruta.img} alt={ruta.titulo || "Destino recomendado"} />
              <h3>{ruta.titulo}</h3>
              <p>{ruta.descripcion}</p>
            </div>
          ))}
        </div>

        {totalRutas > tarjetasPorPagina && (
          <button type="button" className="flecha" onClick={siguiente} aria-label="Ver siguientes destinos">
            ▶
          </button>
        )}
      </div>

      {totalPaginas > 1 && (
        <div className="carrusel" role="tablist" aria-label="Paginación de destinos">
          {Array.from({ length: totalPaginas }).map((_, numeroPagina) => (
            <span
              key={numeroPagina}
              tabIndex={0}
              role="button"
              aria-label={`Ir a la página ${numeroPagina + 1}`}
              className={paginaActual === numeroPagina ? "activo" : ""}
              onClick={() => setIndice(numeroPagina * tarjetasPorPagina)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setIndice(numeroPagina * tarjetasPorPagina)
              }}
            ></span>
          ))}
        </div>
      )}
    </article>
  )
}

export default SeccionRecomendaciones