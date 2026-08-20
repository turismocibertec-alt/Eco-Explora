import { useState } from "react"
import { estrategias } from "../../data/inicio"

function Estrategias() {
  const [activa, setActiva] = useState(null)

  const alternar = (index) => {
    setActiva((actual) => (actual === index ? null : index))
  }

  return (
    <section className="seccion-estrategias">
      <h2 className="subtitulo-principal">ESTRATEGIAS</h2>
      <p className="parrafo-estrategias">
        Estas son las líneas de acción con las que trabajamos para construir
        un turismo más sostenible en cada rincón del Perú.
      </p>

      <div className="grid-estrategias">
        {estrategias.map((estrategia, index) => (
          <article
            className={`tarjeta-estrategia ${activa === index ? "activa" : ""}`}
            key={index}
            style={{ "--color-estrategia": estrategia.color }}
            onClick={() => alternar(index)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && alternar(index)}
          >
            <span className="icono-estrategia">
              <img src={estrategia.icono} alt={estrategia.titulo} />
            </span>
            <h3>{estrategia.titulo}</h3>
            <div className="tarjeta-estrategia-desplegable">
              <p>{estrategia.descripcion}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Estrategias
