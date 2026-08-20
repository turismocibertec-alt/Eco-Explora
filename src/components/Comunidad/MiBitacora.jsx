import React, { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { 
  obtenerNotas, 
  agregarNota, 
  eliminarNota, 
  obtenerEventos, 
  agregarEvento 
} from "../../services/dbService"

function MiBitacora() {
  const { user } = useAuth()

  // Fecha-Calendario
  const hoy = new Date()
  const anioActual = hoy.getFullYear()
  const mesActual = hoy.getMonth()
  const diaHoy = hoy.getDate()

  const nombreMes = hoy.toLocaleString("es-ES", { month: "long" })
  const mesCapitalizado = nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1)

  const totalDiasMes = new Date(anioActual, mesActual + 1, 0).getDate()
  let primerDiaSemana = new Date(anioActual, mesActual, 1).getDay() - 1 
  if (primerDiaSemana === -1) primerDiaSemana = 6

  // Estados
  const [notas, setNotas] = useState([{ id: 1, texto: "Llevar paraguas y cortaviento" }])
  const [nuevaNota, setNuevaNota] = useState("")

  const [eventos, setEventos] = useState([{ id: 1, dia: diaHoy, titulo: "Salida de campo" }])
  const [diaSeleccionado, setDiaSeleccionado] = useState(diaHoy)
  const [nuevoEventoTitulo, setNuevoEventoTitulo] = useState("")

  // ÁLBUMES / COLLAGES 
  const [albumes, setAlbumes] = useState([
    {
      id: 1,
      nombre: "Collage 1",
      fotos: [
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80"
      ]
    }
  ])
  const [albumActivoId, setAlbumActivoId] = useState(1)

  useEffect(() => {
    if (!user) return
    const cargarDatos = async () => {
      try {
        const dataNotas = await obtenerNotas(user.uid)
        if (dataNotas && dataNotas.length > 0) setNotas(dataNotas)
        
        const dataEventos = await obtenerEventos(user.uid)
        if (dataEventos && dataEventos.length > 0) setEventos(dataEventos)
      } catch (err) {
        console.warn("Usando datos locales de respaldo.", err)
      }
    }
    cargarDatos()
  }, [user])

  // --- NOTAS ---
  const handleAddNota = async (e) => {
    if (e.key === "Enter" && nuevaNota.trim()) {
      const notaObj = { id: Date.now(), texto: nuevaNota.trim() }
      setNotas([...notas, notaObj])
      setNuevaNota("")
      if (user) { try { await agregarNota(user.uid, nuevaNota.trim()) } catch (err) { console.error(err) } }
    }
  }

  const handleDeleteNota = async (id) => {
    setNotas(notas.filter((n) => n.id !== id))
    if (user) { try { await eliminarNota(user.uid, id) } catch (err) { console.error(err) } }
  }

  // --- EVENTOS ---
  const handleAddEvento = async () => {
    if (!diaSeleccionado || !nuevoEventoTitulo.trim()) return
    const nuevoEv = { id: Date.now(), dia: diaSeleccionado, titulo: nuevoEventoTitulo.trim() }
    setEventos([...eventos, nuevoEv])
    setNuevoEventoTitulo("")
    if (user) { try { await agregarEvento(user.uid, diaSeleccionado, nuevoEventoTitulo.trim()) } catch (err) { console.error(err) } }
  }

  const handleCrearNuevoAlbum = () => {
    const nuevoId = Date.now()
    const nuevoNombre = `Collage ${albumes.length + 1}`
    setAlbumes([...albumes, { id: nuevoId, nombre: nuevoNombre, fotos: [] }])
    setAlbumActivoId(nuevoId)
  }

  const handleSubirFoto = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const albumActual = albumes.find(a => a.id === albumActivoId)
    
    // Límite de 3 fotos por carpeta
    if (albumActual && albumActual.fotos.length >= 3) {
      alert("Este collage ya tiene el límite de 3 fotos. Crea un nuevo collage con el botón '+' para subir más.")
      return
    }

    const imageUrl = URL.createObjectURL(file)
    setAlbumes(albumes.map(album => {
      if (album.id === albumActivoId) {
        return { ...album, fotos: [...album.fotos, imageUrl] }
      }
      return album
    }))
  }

  const albumSeleccionadoObj = albumes.find(a => a.id === albumActivoId) || albumes[0]

  return (
    <section className="panel-privado-container">
      <div className="panel-privado-header">
        <h3>Mi Bitácora Ecoturística</h3>
        <span className="badge-privado">🔒 Solo visible para ti</span>
      </div>

      <div className="grid-tres-columnas">
        {/* CALENDARIO */}
        <div className="columna-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
            <h4 style={{ margin: 0 }}>📅 Próximas Salidas</h4>
            <span style={{ fontSize: "0.8rem", fontWeight: "bold", color: "#2c5282" }}>
              {mesCapitalizado} {anioActual}
            </span>
          </div>

          <div className="mini-calendario-header">
            <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
          </div>

          <div className="calendario-grid">
            {Array.from({ length: primerDiaSemana }).map((_, i) => (
              <div key={"vacio-" + i} className="dia-vacio" />
            ))}

            {Array.from({ length: totalDiasMes }, (_, i) => i + 1).map((d) => {
              const tieneEvento = eventos.some((ev) => Number(ev.dia) === d)
              const esHoy = d === diaHoy
              const esSeleccionado = diaSeleccionado === d

              let clasesButton = "dia-btn"
              if (esHoy) clasesButton += " dia-hoy"
              if (tieneEvento) clasesButton += " dia-activo"
              if (esSeleccionado) clasesButton += " dia-seleccionado"

              return (
                <button
                  key={d}
                  className={clasesButton}
                  onClick={() => setDiaSeleccionado(d)}
                >
                  {d}
                </button>
              )
            })}
          </div>

          {diaSeleccionado && (
            <div className="form-evento-rapido" style={{ marginTop: "10px" }}>
              <input
                type="text"
                className="input-nota"
                placeholder={"Evento p/ día " + diaSeleccionado + "..."}
                value={nuevoEventoTitulo}
                onChange={(e) => setNuevoEventoTitulo(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddEvento()}
              />
              <button className="btn-guardar-evento" onClick={handleAddEvento}>+</button>
            </div>
          )}

          <div className="eventos-lista" style={{ marginTop: "8px" }}>
            {eventos
              .filter((ev) => Number(ev.dia) === diaSeleccionado)
              .map((ev) => (
                <p key={ev.id} className="evento-texto">
                  📍 <strong>Día {ev.dia}:</strong> {ev.titulo}
                </p>
              ))}
          </div>
        </div>

        {/* NOTAS DE EQUIPAJE */}
        <div className="columna-card">
          <h4>📝 Notas de Equipaje</h4>
          <ul className="lista-notas">
            {notas.map((n) => (
              <li key={n.id} className="item-nota">
                <span>📌 {n.texto}</span>
                <button className="btn-borrar-nota" onClick={() => handleDeleteNota(n.id)}>×</button>
              </li>
            ))}
          </ul>
          <input
            type="text"
            className="input-nota"
            placeholder="+ Agregar nota y presiona Enter..."
            value={nuevaNota}
            onChange={(e) => setNuevaNota(e.target.value)}
            onKeyDown={handleAddNota}
          />
        </div>

        {/* ÁLBUM */}
        <div className="columna-card" style={{ maxHeight: "500px", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <h4 style={{ margin: 0 }}>📸 Álbum Personal</h4>
            <label className="btn-guardar-evento" style={{ padding: "4px 10px", fontSize: "0.75rem", cursor: "pointer" }}>
              + Foto
              <input type="file" accept="image/*" onChange={handleSubirFoto} style={{ display: "none" }} />
            </label>
          </div>

          {/* Selector de Collages */}
          <div style={{ display: "flex", gap: "6px", alignItems: "center", marginBottom: "10px", overflowX: "auto" }}>
            {albumes.map((alb) => (
              <button
                key={alb.id}
                onClick={() => setAlbumActivoId(alb.id)}
                style={{
                  padding: "3px 8px",
                  fontSize: "0.75rem",
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: alb.id === albumActivoId ? "#00838f" : "#e0f7fa",
                  color: alb.id === albumActivoId ? "#fff" : "#006064",
                  fontWeight: alb.id === albumActivoId ? "bold" : "normal"
                }}
              >
                {alb.nombre} ({alb.fotos.length}/3)
              </button>
            ))}
            <button
              onClick={handleCrearNuevoAlbum}
              title="Crear nuevo collage"
              style={{
                padding: "2px 8px",
                fontSize: "0.8rem",
                borderRadius: "50%",
                border: "1px dashed #00838f",
                background: "transparent",
                color: "#00838f",
                cursor: "pointer"
              }}
            >
              +
            </button>
          </div>

          {/* Galería máximo 3 fotos por vista */}
          <div className="galeria-fotos-amplia" style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "380px", overflowY: "auto" }}>
            {albumSeleccionadoObj?.fotos.length > 0 ? (
              albumSeleccionadoObj.fotos.map((url, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    width: "100%", 
                    height: "100px", 
                    borderRadius: "8px", 
                    overflow: "hidden", 
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)" 
                  }}
                >
                  <img
                    src={url}
                    alt={"Recuerdo " + (idx + 1)}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              ))
            ) : (
              <p style={{ fontSize: "0.8rem", color: "#888", textAlign: "center", marginTop: "20px" }}>
                Collage vacío. Agrega hasta 3 fotos con el botón <strong>+ Foto</strong>.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MiBitacora