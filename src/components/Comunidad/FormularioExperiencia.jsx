import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import { crearExperiencia, subirImagen } from "../../services/dbService"
import { comunidadesEcorutas } from "../../data/ecorutas"
import u1 from "../../img/comunidad-usuario.png"

const FormularioExperiencia = ({ onPublicarExito }) => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [nombreUsuario, setNombreUsuario] = useState("")
  
  // Perfil persistente con localStorage
  const [nivelExplorador, setNivelExplorador] = useState(() => {
    return localStorage.getItem("eco_nivel") || "Principiante"
  })
  const [interesPrincipal, setInteresPrincipal] = useState(() => {
    return localStorage.getItem("eco_interes") || "Trekking"
  })
  const [bioBreve, setBioBreve] = useState(() => {
    return localStorage.getItem("eco_bio") || ""
  })
  
  const [ruta, setRuta] = useState(
    comunidadesEcorutas && comunidadesEcorutas.length > 0
      ? (comunidadesEcorutas[0].titulo || comunidadesEcorutas[0].nombre)
      : "Lomas de Lucumo"
  )
  
  const [experiencia, setExperiencia] = useState("")
  const [archivoFoto, setArchivoFoto] = useState(null)
  const [vistaPreviaFoto, setVistaPreviaFoto] = useState("")
  const [calificacion, setCalificacion] = useState(3)
  const [hoverEstrella, setHoverEstrella] = useState(0)
  const [recomienda, setRecomienda] = useState("Sí, la recomienda")
  const [cargando, setCargando] = useState(false)

  useEffect(() => {
    if (user) {
      const nombreReal = user.displayName || user.email?.split("@")[0] || "Usuario"
      setNombreUsuario(nombreReal)
    }
  }, [user])

  const handleEditarPerfil = () => {
    const nuevoNombre = prompt("Ingresa tu nuevo nombre de usuario:", nombreUsuario)
    if (nuevoNombre && nuevoNombre.trim() !== "") {
      setNombreUsuario(nuevoNombre.trim())
    }
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setArchivoFoto(file)
      setVistaPreviaFoto(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!experiencia.trim()) {
      alert("Por favor, cuéntanos tu experiencia.")
      return
    }

    if (!user) {
      alert("Debes iniciar sesión para publicar.")
      navigate("/login")
      return
    }

    if (cargando) return
    setCargando(true)

    try {
      const ecorutaEncontrada = comunidadesEcorutas?.find(
        (e) => (e.titulo || e.nombre) === ruta
      )

      const regionAsignada = ecorutaEncontrada?.region || "Costa"
      const imagenSegunRuta = ecorutaEncontrada?.img || ecorutaEncontrada?.imagenUrl || ecorutaEncontrada?.imagen

      const imagenFinal = 
        vistaPreviaFoto || 
        imagenSegunRuta || 
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"

      const nuevaExperiencia = {
        titulo: ruta,
        ruta: ruta,
        region: regionAsignada,
        descripcion: experiencia,
        img: imagenFinal,
        imagenUrl: imagenFinal,
        calificacion,
        recomienda,
        autor: nombreUsuario,
        uidAutor: user.uid,
        userEmail: user.email,
        perfilNivel: nivelExplorador,
        perfilInteres: interesPrincipal
      }

      await crearExperiencia(nuevaExperiencia)
      if (archivoFoto) {
        subirImagen(archivoFoto).catch((err) =>
          console.warn("Segunda plano: no se subió a Storage, se mantendrá la imagen en sesión.", err)
        )
      }

      setExperiencia("")
      setArchivoFoto(null)
      setVistaPreviaFoto("")
      setCalificacion(3)
      setRecomienda("Sí, la recomienda")
      setRuta(
        comunidadesEcorutas && comunidadesEcorutas.length > 0
          ? (comunidadesEcorutas[0].titulo || comunidadesEcorutas[0].nombre)
          : "Lomas de Lucumo"
      )

      // Limpiar input
      const fileInput = document.querySelector('input[type="file"]')
      if (fileInput) fileInput.value = ""

      if (onPublicarExito) onPublicarExito()

    } catch (error) {
      console.error("Error al publicar:", error)
      alert("Ocurrió un problema al guardar tu publicación.")
    } finally {
      setCargando(false)
    }
  }

  if (!user) {
    return (
      <div className="card-invitacion">
        <div className="invitacion-contenido">
          <h2>¿Quieres compartir tu experiencia?</h2>
          <p>Inicia sesión para publicar tus historias, calificar rutas y participar en la comunidad.</p>
          <button 
            type="button" 
            className="btn-iniciar-sesion" 
            onClick={() => navigate("/login")}
          >
            Iniciar Sesión
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="card-publicar-container">
      <div className="card-publicar">
        {/* Perfil */}
        <div className="perfil-columna">
          <img
            src={u1}
            alt="Perfil"
            className="avatar-circulo"
          />
          <span className="usuario-nombre">{nombreUsuario}</span>

          <button type="button" className="btn-editar-perfil" onClick={handleEditarPerfil}>
            Cambiar nombre
          </button>

          <div className="perfil-detalles">
            <div className="perfil-campo">
              <label>Nivel de viajero</label>
              <select 
                className="select-perfil" 
                value={nivelExplorador} 
                onChange={(e) => {
                  setNivelExplorador(e.target.value)
                  localStorage.setItem("eco_nivel", e.target.value)
                }}
              >
                <option value="Principiante">Principiante</option>
                <option value="Intermedio">Explorador</option>
                <option value="Avanzado">Montañista</option>
              </select>
            </div>

            <div className="perfil-campo">
              <label>Preferencia</label>
              <select 
                className="select-perfil" 
                value={interesPrincipal} 
                onChange={(e) => {
                  setInteresPrincipal(e.target.value)
                  localStorage.setItem("eco_interes", e.target.value)
                }}
              >
                <option value="Trekking">Caminatas / Trekking</option>
                <option value="Fotografía">Fotografía de Naturaleza</option>
                <option value="Camping">Campamentos</option>
                <option value="Ciclismo">Ciclismo de Montaña</option>
              </select>
            </div>

            <div className="perfil-campo">
              <label>Sobre ti (opcional)</label>
              <textarea 
                className="mini-bio-input" 
                rows="2" 
                maxLength="80"
                placeholder="Ej. Fan del trekking y la fotografía..."
                value={bioBreve}
                onChange={(e) => {
                  setBioBreve(e.target.value)
                  localStorage.setItem("eco_bio", e.target.value)
                }}
              />
            </div>
          </div>
        </div>

        {/* Formulario Principal */}
        <form className="form-columna" onSubmit={handleSubmit}>
          <div className="campo-grupo">
            <label>¿Qué ruta realizaste?</label>
            <select className="campo-input" value={ruta} onChange={(e) => setRuta(e.target.value)}>
              {comunidadesEcorutas.map((item, idx) => (
                <option key={item.id || idx} value={item.titulo || item.nombre}>
                  {item.titulo || item.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="campo-grupo">
            <label>Cuéntanos tu experiencia</label>
            <textarea
              className="campo-input textarea-fijo"
              rows="4"
              value={experiencia}
              onChange={(e) => setExperiencia(e.target.value)}
              placeholder="Escribe los detalles de tu viaje..."
              required
            ></textarea>
          </div>

          <div className="campo-grupo">
            <label>Subir foto de la ruta</label>
            <input 
              type="file" 
              accept="image/*" 
              className="campo-input" 
              onChange={handleFileChange} 
            />
            {vistaPreviaFoto && (
              <div style={{ marginTop: "10px", width: "100%", height: "120px", borderRadius: "8px", overflow: "hidden" }}>
                <img 
                  src={vistaPreviaFoto} 
                  alt="Vista previa" 
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                />
              </div>
            )}
          </div>

          <div className="campo-grupo">
            <label>¿Cómo calificarías tu experiencia?</label>
            <div className="estrellas-selector" onMouseLeave={() => setHoverEstrella(0)}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={(hoverEstrella || calificacion) >= star ? "activa" : "gris"}
                  onClick={() => setCalificacion(star)}
                  onMouseEnter={() => setHoverEstrella(star)}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <div className="campo-grupo">
            <label>¿Recomendarías esta ruta?</label>
            <div className="radio-opciones">
              <label>
                <input
                  type="radio"
                  name="recomienda"
                  value="Sí, la recomienda"
                  checked={recomienda === "Sí, la recomienda"}
                  onChange={(e) => setRecomienda(e.target.value)}
                />{" "}
                Sí, la recomienda
              </label>
              <label>
                <input
                  type="radio"
                  name="recomienda"
                  value="No la recomienda"
                  checked={recomienda === "No la recomienda"}
                  onChange={(e) => setRecomienda(e.target.value)}
                />{" "}
                No la recomienda
              </label>
            </div>
          </div>

          <button type="submit" className="btn-publicar" disabled={cargando}>
            {cargando ? "Publicando..." : "Publicar"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default FormularioExperiencia