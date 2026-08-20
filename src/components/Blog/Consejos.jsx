import { useState } from "react"
import {informacion} from "../../data/blog"

function Consejos() {
  const [indice, setIndice] = useState(0)
  const siguiente = () => {
    setIndice((indice + 1) % informacion.length)
  }
  const actual = informacion[indice]
  return (
    <article className="blog-consejos">
      <h2>{actual.titulo}</h2>
      <div className="blog-cons1">
        <img src={actual.imagen} alt={actual.titulo} />
        <p>{actual.texto}</p>
        <button
          className="blog-flecha-siguiente"
          onClick={siguiente}
          aria-label="Siguiente información"
        >
          ▶
        </button>
      </div>
    </article>
  )
}

export default Consejos
