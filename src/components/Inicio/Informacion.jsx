import { Link } from "react-router-dom"
import { tarjetas, resultado } from "../../data/inicio"
import video from "../../video/inicio.mp4"

function Informacion({ setPaginaActual }) {
  return (
    <>
      <h2 id="turismo" className="subtitulo-principal">
        ¿ QUÉ ES TURISMO SOSTENIBLE ?
      </h2>

      <div className="orden-total">
        <article className="orden">
          <strong className="subtitulo-secundario">
            El turismo deja huellas,
            <br />
            <u>no</u> cicatrices.
          </strong>
          <p className="parrafo-info">
            Es viajar de forma responsable, respetando la naturaleza, valorando
            las culturas locales y contribuyendo al bienestar de las
            comunidades. Así se ve el turismo sostenible en la práctica.
          </p>
          <video src={video} controls></video>
        </article>

        {/* TARJETAS */}
        <section className="contenedor-tarjetas">
          {tarjetas.map((tarjeta, index) => (
            <article className="tarjetas" key={index}>
              <img src={tarjeta.imagen} alt="tarjeta" />
              <h3>
                <b>{tarjeta.titulo}</b>
              </h3>
              <p>{tarjeta.descripcion}</p>
              <Link to={`/${tarjeta.pagina}`}>{tarjeta.enlace}</Link>
            </article>
          ))}
        </section>
      </div>

      {/* RESULTADOS */}
      <article className="conteo">
        {resultado.map((resultados, index) => (
          <div key={index}>
            <img src={resultados.imagen} alt="resultado" />
            <div>
              <h3>{resultados.numero}</h3>
              <p>{resultados.texto}</p>
            </div>
          </div>
        ))}
      </article>
    </>
  )
}

export default Informacion
