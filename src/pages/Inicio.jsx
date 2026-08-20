import Encabezado from "../components/Inicio/Encabezado"
import Informacion from "../components/Inicio/Informacion"
import Estrategias from "../components/Inicio/Estrategias"
import "../styles/inicio.css"
function Inicio() {
  return (
    <div className="body">
      <Encabezado />
      <Informacion />
      <Estrategias/>
    </div>
  )
}
export default Inicio