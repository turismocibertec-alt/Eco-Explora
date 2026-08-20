import { useState } from "react"
import {destinos} from "../../data/blog"

function Lugares() {
  const [pagina, setPagina] = useState(0)
  const inicio = pagina * 3
  const destinosVisibles = destinos.slice(inicio, inicio + 3)

  return (
    <div className="blog-seccion-lugares">
      <h3>Nuevos destinos</h3>

      <aside className="blog-nuevos-lugares">
        {destinosVisibles.map((destino, index) => (
          <article className="blog-tarjeta" key={inicio + index}>
            <img src={destino.imagen} alt={destino.nombre} />

            <div className="blog-info">
              <h4>{destino.nombre}</h4>

              <p>{destino.descripcion}</p>
            </div>
          </article>
        ))}
      </aside>

      {/* CÍRCULOS DEL CARRUSEL */}
      <div className="blog-indicadores">
        <button
          className={pagina === 0 ? "blog-activo" : ""}
          onClick={() => setPagina(0)}
          aria-label="Ver primeros destinos"
        ></button>

        <button
          className={pagina === 1 ? "blog-activo" : ""}
          onClick={() => setPagina(1)}
          aria-label="Ver siguientes destinos"
        ></button>

        <button
          className={pagina === 2 ? "blog-activo" : ""}
          onClick={() => setPagina(2)}
          aria-label="Ver últimos destinos"
        ></button>
      </div>
    </div>
  )
}

export default Lugares
