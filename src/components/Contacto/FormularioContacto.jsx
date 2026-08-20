import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import { guardarMensajeContacto } from "../../services/dbService"

const estadoInicial = {
  nombres: "",
  apellidos: "",
  correo: "",
  telefono: "",
  mensaje: "",
}

function FormularioContacto() {
  const [datos, setDatos] = useState(estadoInicial)
  const [errores, setErrores] = useState({})
  const [cargando, setCargando] = useState(false)

  const { user } = useAuth()
  const navigate = useNavigate()

  const cambiarInput = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  const validar = () => {
    const nuevosErrores = {}
    if (!datos.nombres) nuevosErrores.nombres = "Ingresa tus nombres"
    if (!datos.apellidos) nuevosErrores.apellidos = "Ingresa tus apellidos"
    if (!datos.correo.includes("@"))
      nuevosErrores.correo = "Ingresa un correo válido"
    if (!datos.mensaje) nuevosErrores.mensaje = "Escribe tu mensaje"

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const EnviaFormulario = async (e) => {
    e.preventDefault()
    if (!validar()) return

    // Si no está autenticado, iniciar sesión
    if (!user) {
      alert("Debes iniciar sesión o registrarte para enviar un mensaje.")
      navigate("/login")
      return
    }

    setCargando(true)

    try {
      await guardarMensajeContacto(datos, user)
      alert(`¡Gracias ${datos.nombres}! Tu mensaje fue enviado correctamente.`)
      setDatos(estadoInicial)
      setErrores({})
    } catch (error) {
      console.error("Error al enviar mensaje:", error)
      alert("Hubo un problema al enviar el mensaje. Inténtalo nuevamente.")
    } finally {
      setCargando(false)
    }
  }

  const Limpiar = () => {
    setDatos(estadoInicial)
    setErrores({})
  }

  return (
    <section className="contenedor-formulario">
      <div className="orden-sub">
        <h2 className="subtitulo">Envíanos un mensaje</h2>
      </div>
      <article className="orden-columna">
        <form onSubmit={EnviaFormulario}>
          <div className="orden-horizontal">
            <div>
              <h3>Nombres</h3>
              <input
                type="text"
                name="nombres"
                value={datos.nombres}
                onChange={cambiarInput}
              />
              {errores.nombres && <p>{errores.nombres}</p>}
            </div>
            <div>
              <h3>Apellidos</h3>
              <input
                type="text"
                name="apellidos"
                value={datos.apellidos}
                onChange={cambiarInput}
              />
              {errores.apellidos && <p>{errores.apellidos}</p>}
            </div>
          </div>
          <div className="orden-horizontal">
            <div>
              <h3>Correo electrónico</h3>
              <input
                type="email"
                name="correo"
                value={datos.correo}
                onChange={cambiarInput}
              />
              {errores.correo && <p>{errores.correo}</p>}
            </div>
            <div>
              <h3>Teléfono</h3>
              <input
                type="tel"
                name="telefono"
                value={datos.telefono}
                onChange={cambiarInput}
              />
            </div>
          </div>
          <div>
            <h3>Mensaje</h3>
            <textarea
              name="mensaje"
              value={datos.mensaje}
              onChange={cambiarInput}
            ></textarea>
            {errores.mensaje && <p>{errores.mensaje}</p>}
          </div>
          <button type="submit" className="boton-color" disabled={cargando}>
            {cargando ? "Enviando..." : "Enviar mensaje"}
          </button>
          <button type="button" onClick={Limpiar} className="boton-color2">
            Limpiar formulario
          </button>
        </form>
      </article>
    </section>
  )
}

export default FormularioContacto
