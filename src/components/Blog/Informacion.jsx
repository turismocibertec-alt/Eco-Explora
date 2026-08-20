import { useState } from "react"
import foto1 from "../../img/blog-foto1.jpg"
import foto2 from "../../img/blog-foto2.jpg"
import foto3 from "../../img/blog-foto3.jpg"
import foto4 from "../../img/blog-foto4.jpg"
import videoPeru from "../../video/peru.mp4"

function Informacion() {
  const fotos = [foto1, foto2, foto3, foto4]
  const [imagenActual, setImagenActual] = useState(0)

  const anterior = () => {
    setImagenActual((imagenActual - 1 + fotos.length) % fotos.length)
  }

  const siguiente = () => {
    setImagenActual((imagenActual + 1) % fotos.length)
  }

  return (
    <section className="blog-informacion">
      <article>
        {/* CARRUSEL */}
        <div className="blog-carrusel">
          <img
            src={fotos[imagenActual]}
            alt="Festividades"
            className="blog-img-festividades"
          />

          {/* BOTÓN ANTERIOR */}
          <button
            onClick={anterior}
            className="blog-flecha blog-flecha-izquierda"
          >
            ❮
          </button>

          {/* BOTÓN SIGUIENTE */}
          <button
            onClick={siguiente}
            className="blog-flecha blog-flecha-derecha"
          >
            ❯
          </button>
        </div>

        {/* TEXTO */}
        <p className="blog-texto-festividades">
          Las festividades del Perú son celebraciones culturales que reúnen
          tradiciones ancestrales, música, danzas, gastronomía y expresiones
          religiosas de sus diferentes regiones. Cada fiesta refleja la historia
          y la identidad de los pueblos peruanos, combinando costumbres
          indígenas, españolas y mestizas que se han conservado a través de
          generaciones.
          <br />
          Estas celebraciones se realizan durante todo el año y permiten a los
          visitantes conocer la diversidad cultural del país, participar en
          experiencias únicas y fortalecer el turismo sostenible al apoyar a las
          comunidades locales.
        </p>

        {/* BOTÓN */}
        <button className="blog-btn">
          <a
            href="https://www.perudefiestafilm.com/es"
            target="_blank"
            rel="noopener noreferrer"
          >
            Más información
          </a>
        </button>
      </article>

      {/* VIDEO */}
      <video
        src={videoPeru}
        controls
        preload="metadata"
        className="blog-video"
      />
    </section>
  )
}

export default Informacion
