import { regiones } from "../../data/explora"

import costa from "../../img/explora-region1.jpg"
import sierra from "../../img/explora-region2.jpg"
import selva from "../../img/explora-region3.jpg"

function Regiones() {
  const imagenes = {
    costa: costa,
    sierra: sierra,
    selva: selva,
  }

  const efectoEntrada = (e) => {
    e.currentTarget.style.transform = "translateY(-10px) scale(1.02)"
    e.currentTarget.style.boxShadow = "0 12px 25px rgba(0, 0, 0, 0.20)"
  }

  const efectoSalida = (e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)"
    e.currentTarget.style.boxShadow = "none"
  }

  return (
    <section className="explora-regiones">
      <h2 className="regiones-titulo">Las Tres Regiones del Perú</h2>

      <div className="explora-contenedor-regiones">
        {regiones.map((region) => (
          <article
            className="explora-tarjeta"
            key={region.id}
            onMouseEnter={efectoEntrada}
            onMouseLeave={efectoSalida}
            style={{
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
              overflow: "hidden",
              borderRadius: "12px",
            }}
          >
            <img
              src={imagenes[region.imagen]}
              alt={region.titulo}
              className="explora-imagen-destino"
              style={{
                transition: "transform 0.4s ease",
              }}
            />

            <div className="explora-tarjeta-cuerpo">
              <h3>{region.titulo}</h3>
              <p>{region.descripcion}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Regiones