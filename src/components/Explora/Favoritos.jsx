import { useState } from "react"

import huacachina from "../../img/explora-favoritos1.jpg"
import paracas from "../../img/explora-favoritos2.jpg"
import pampachiri from "../../img/explora-favoritos3.webp"
import titicaca from "../../img/explora-favoritos4.jpg"
import kuelap from "../../img/explora-favoritos5.jpg"
import sandoval from "../../img/explora-favoritos6.jpg"

function Favoritos() {
  const [destinos, setDestinos] = useState({
    huacachina: false,
    pampachiri: false,
    kuelap: false,
  })

  return (
    <section className="favoritos">

      <h2 className="titulo-favoritos">
        Los Favoritos de los Viajeros
      </h2>

      <div className="contenedor-favoritos">

        {/* HUACACHINA - PARACAS */}
        <article className="lugar">

          <img
            src={destinos.huacachina ? paracas : huacachina}
            alt={destinos.huacachina ? "Paracas" : "Huacachina"}
            className="img-huacachina"
          />

          <div className="info1">

            <h3>
              {destinos.huacachina ? "Paracas" : "Huacachina"}
            </h3>

            <p>
              {destinos.huacachina
                ? "Explora Paracas, un destino donde el desierto se encuentra con el mar. Descubre la Reserva Nacional de Paracas, sus impresionantes paisajes costeros, playas tranquilas y la gran variedad de especies marinas que habitan en este ecosistema único del Perú."
                : "Descubre Huacachina, un impresionante oasis rodeado de enormes dunas doradas. Vive la emoción de recorrer el desierto en buggies, deslizarte en sandboard y contemplar uno de los atardeceres más espectaculares del Perú. Un destino perfecto para los amantes de la aventura y la naturaleza."}
            </p>

          </div>

          <div className="contenedor-boton">

            <button
              id="boton"
              onClick={() =>
                setDestinos({
                  ...destinos,
                  huacachina: !destinos.huacachina,
                })
              }
            >
              Continuar explorando
            </button>

          </div>

        </article>


        {/* PAMPACHIRI - LAGO TITICACA */}
        <article className="lugar">

          <div className="info2">

            <h3>
              {destinos.pampachiri ? "Lago Titicaca" : "Pampachiri"}
            </h3>

            <p>
              {destinos.pampachiri
                ? "Conoce el Lago Titicaca, el lago navegable más alto del mundo. Explora sus islas, comunidades ancestrales y tradiciones andinas que mantienen viva la cultura peruana. Sus paisajes naturales y aguas azules ofrecen una experiencia única llena de historia y conexión con la naturaleza."
                : "Explora Pampachiri, un destino sorprendente de Apurímac, rodeado de paisajes naturales y formaciones rocosas únicas. Sus impresionantes construcciones de piedra, la famosa Casa de los Pitufos y el Bosque de Piedras crean un escenario fascinante para quienes desean explorar lugares diferentes y descubrir la belleza natural de los Andes del Perú."}
            </p>

          </div>

          <div className="contenedor-boton">

            <button
              id="boton"
              onClick={() =>
                setDestinos({
                  ...destinos,
                  pampachiri: !destinos.pampachiri,
                })
              }
            >
              Continuar explorando
            </button>

          </div>

          <img
            src={destinos.pampachiri ? titicaca : pampachiri}
            alt={destinos.pampachiri ? "Lago Titicaca" : "Pampachiri"}
            className="img-machu"
          />

        </article>


        {/* KUÉLAP - LAGO SANDOVAL */}
        <article className="lugar">

          <img
            src={destinos.kuelap ? sandoval : kuelap}
            alt={destinos.kuelap ? "Lago Sandoval" : "Kuélap"}
            className="img-kuelap"
          />

          <div className="info3">

            <h3>
              {destinos.kuelap ? "Lago Sandoval" : "Kuélap"}
            </h3>

            <p>
              {destinos.kuelap
                ? "Descubre el Lago Sandoval, un hermoso destino ubicado en la Amazonía peruana. Rodeado de bosques tropicales, alberga una gran biodiversidad con especies de flora y fauna únicas. Sus paisajes naturales permiten disfrutar de una experiencia inolvidable en contacto con la riqueza de la Selva."
                : "Explora Kuélap, la majestuosa fortaleza de la cultura Chachapoyas, rodeada de montañas y naturaleza. Sus enormes murallas, paisajes impresionantes y misteriosa historia la convierten en un destino único para quienes desean descubrir uno de los tesoros arqueológicos más fascinantes del Perú."}
            </p>

          </div>

          <div className="contenedor-boton">

            <button
              id="boton"
              onClick={() =>
                setDestinos({
                  ...destinos,
                  kuelap: !destinos.kuelap,
                })
              }
            >
              Continuar explorando
            </button>

          </div>

        </article>

      </div>

    </section>
  )
}

export default Favoritos