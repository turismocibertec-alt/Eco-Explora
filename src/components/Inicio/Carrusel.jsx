import { useState, useEffect } from "react"
import { paisajes } from "../../data/inicio"

function Carrusel() {
  const [c, setC] = useState(0)

  function siguiente() {
    setC((c) => (c >= paisajes.length - 1 ? 0 : c + 1))
  }

  function anterior() {
    setC((c) => (c <= 0 ? paisajes.length - 1 : c - 1))
  }

  useEffect(() => {
    const intervalo = setInterval(() => {
      siguiente()
    }, 2000)

    return () => clearInterval(intervalo)
  }, [])

  return (
    <div className="carrusel-contenedor">
      <div
        className="carrusel-pista"
        style={{ transform: `translateX(-${c * 100}%)` }}
      >
        {paisajes.map((img, i) => (
          <img key={i} className="banner" src={img} alt={`Paisaje ${i + 1}`} />
        ))}
      </div>

      <button className="carrusel-boton carrusel-anterior" onClick={anterior}>
        ←
      </button>
      <button className="carrusel-boton carrusel-siguiente" onClick={siguiente}>
        →
      </button>
    </div>
  )
}

export default Carrusel
