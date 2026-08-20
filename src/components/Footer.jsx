import { Link } from "react-router-dom"
import logo from "../img/LOGO1.png"
import facebook from "../img/redes1.png"
import instagram from "../img/redes2.png"
import x from "../img/redes3.png"
import tiktok from "../img/redes4.png"

function Footer() {
  return (
    <footer className="pie">
      <div className="pie-container">
        <div className="pie-datos">
          <div className="pie-logo">
            <img src={logo} alt="Logo_Footer" className="img-pie" />
            <div className="texto-pie">
              <h2>ECO EXPLORA</h2>
              <p>Explora la naturaleza</p>
            </div>
          </div>
          <hr />
          <p className="pie-descripcion">
            Conectamos a miles con la naturaleza hacia rutas sostenibles.
          </p>
          <div className="pie-redes">
            <a
              href="https://www.facebook.com/EcoExplora1?locale=es_LA"
              target="_blank"
              rel="noreferrer"
            >
              <img src={facebook} alt="Facebook" />
            </a>
            <a
              href="https://www.instagram.com/ecoex.plora/"
              target="_blank"
              rel="noreferrer"
            >
              <img src={instagram} alt="Instagram" />
            </a>
            <a
              href="https://x.com/Ecoexplore?s=20"
              target="_blank"
              rel="noreferrer"
            >
              <img src={x} alt="Twitter" />
            </a>
            <a
              href="https://www.tiktok.com/@ecoexplore__"
              target="_blank"
              rel="noreferrer"
            >
              <img src={tiktok} alt="TikTok" />
            </a>
          </div>
        </div>
        <div className="pie-col-area">
          <h3>ÁREAS</h3>
          <div className="area-enlaces">
            <Link to="/">Inicio</Link>
            <Link to="/explora">Explora</Link>
            <Link to="/ecorutas">Ecorutas</Link>
            <Link to="/comunidad">Comunidad</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contacto">Contacto</Link>
          </div>
        </div>
        <div className="pie-col-medios">
          <h3>ÚNETE A NUESTRA COMUNIDAD</h3>
          <p>Recibe noticias y novedades sobre nuestras rutas.</p>
          <p>
            <b>CORREO: </b>turismoods@gmail.com
          </p>
          <p>
            <b>TELÉFONO: </b>912-345-678
          </p>
        </div>
      </div>
      <div className="pie-abajo">
        <p>
          &copy; {new Date().getFullYear()} Comunidad Ecológica. Todos los
          derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer
