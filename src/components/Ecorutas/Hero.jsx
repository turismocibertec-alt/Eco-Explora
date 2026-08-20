import { useState } from "react"
import i0 from "../../img/EcoRutas-icon-00.png"
import bannerHero from "../../img/EcoRutas-banner-01.jpg"

function Hero({ setBusqueda }) {
  const [texto, setTexto] = useState("")

  const ejecutarBusqueda = (evento) => {
    evento.preventDefault()
    setBusqueda(texto.trim())
  }

  const manejarCambio = (e) => {
    const valor = e.target.value
    setTexto(valor)
    if (valor === "") {
      setBusqueda("")
    }
  }

  return (
    <section
      className="hero-principal"
      style={{ backgroundImage: `url(${bannerHero})` }}
    >
      <div className="hero-contenido">
        <h1>
          <em>REDESCUBRE EL PERÚ</em>
        </h1>
        <p>
          <em>FORMA PARTE DEL CAMBIO</em>
        </p>

        <form onSubmit={ejecutarBusqueda} className="hero-form">
          <div className="input-contenedor">
            <input
              type="text"
              placeholder="Buscar destino, actividad o región..."
              value={texto}
              onChange={manejarCambio}
              aria-label="Buscar en EcoRutas"
            />
            {texto && (
              <button
                type="button"
                className="btn-limpiar-input"
                onClick={() => { setTexto(""); setBusqueda(""); }}
                aria-label="Borrar texto"
              >
                ✕
              </button>
            )}
          </div>
          <button type="submit" aria-label="Ejecutar búsqueda">
            <img src={i0} alt="" className="lupa" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  )
}

export default Hero