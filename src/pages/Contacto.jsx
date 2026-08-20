import InfoContacto from "../components/Contacto/InfoContacto"
import FormularioContacto from "../components/Contacto/FormularioContacto"
import "../styles/contacto.css"

function Contacto() {
  return (
    <div className="body1">
      <div className="info-inicio">
        <h1>Contáctanos</h1>
        <p className="sub-principal">
          ¿Tienes preguntas, sugerencias o quieres colaborar con
          nosotros?Escríbenos, nos encantará conocer tu opinión.
        </p>
      </div>
      <FormularioContacto />
      <InfoContacto />
    </div>
  )
}
export default Contacto
