import { useState } from "react"
import FormularioExperiencia from "../components/Comunidad/FormularioExperiencia"
import Experiencias from "../components/Comunidad/Experiencias"
import MiActividad from "../components/Comunidad/MiActividad"
import MiBitacora from "../components/Comunidad/MiBitacora"
import "../styles/comunidad.css"

function Comunidad() {
  const [recargar, setRecargar] = useState(false)

  return (
    <main className="comunidad-container">
      {/* BANNER SUPERIOR */}
      <header className="comunidad-banner">
        <div className="banner-titulo">
          <div>
            <h1>¡CUÉNTANOS TU EXPERIENCIA!</h1>
            <p>Tu opinión nos ayuda a mejorar y a inspirar a más viajeros.</p>
          </div>
        </div>
      </header>

      {/* PERFIL Y FORMULARIO */}
      <FormularioExperiencia onPublicarExito={() => setRecargar(!recargar)} />

      {/* SECCIÓN INFERIOR */}
      <div className="seccion-inferior">
        <Experiencias recargar={recargar} />
        <MiActividad recargar={recargar} />
      </div>

      <MiBitacora />
    </main>
  )
}

export default Comunidad