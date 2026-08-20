import Carrusel from "./Carrusel"

function Encabezado() {
  function irATurismo() {
    document.getElementById("turismo").scrollIntoView({
      behavior: "smooth",
    })
  }

  return (
    <section className="seccion-banner">
      <Carrusel />
      <article className="contenido-banner">
        <div className="texto-izquierda">
          <p>
            CADA VIAJE DEJA UNA HUELLA,
            <br />
            HAZ QUE SEA POSITIVA
          </p>
          <p>
            En Eco Explora promovemos viajes conscientes que conectan con la
            naturaleza, apoyan comunidades locales y cuida nuestro planeta.
          </p>
          <button className="boton-inicio" onClick={irATurismo}>
            Para más información aquí
          </button>
        </div>
        <div className="titulo-derecha">
          <h1>ECO EXPLORA</h1>
        </div>
      </article>
    </section>
  )
}
export default Encabezado
