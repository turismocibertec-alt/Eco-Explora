import Banner from "../components/Explora/Banner"
import Favoritos from "../components/Explora/Favoritos"
import Regiones from "../components/Explora/Regiones"
import "../styles/explora.css"

function Explora() {
  return (
    <div className="explora-principal">
      <Banner />
      <Regiones />
      <Favoritos />
    </div>
  )
}

export default Explora
