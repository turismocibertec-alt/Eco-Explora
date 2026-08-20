import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { loginUser, registerUser } from "../services/authService"
import "../styles/auth.css"

export const AuthPage = () => {
  const [isRegistering, setIsRegistering] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const cleanUser = username.trim().split("@")[0]

    if (!cleanUser) {
      setError("Por favor ingresa un nombre de usuario.")
      setLoading(false)
      return
    }

    const fullEmail = `${cleanUser}@gmail.com`

    try {
      if (isRegistering) {
        await registerUser(fullEmail, password)
      } else {
        await loginUser(fullEmail, password)
      }
      
      // Redirecciona al inicio de la aplicación tras el éxito
      navigate("/")
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setError("Este correo ya está registrado. Selecciona 'Iniciar sesión'.")
      } else if (
        err.code === "auth/invalid-credential" ||
        err.code === "auth/user-not-found" ||
        err.code === "auth/wrong-password"
      ) {
        setError("Usuario o contraseña incorrectos.")
      } else if (err.code === "auth/weak-password") {
        setError("La contraseña debe tener al menos 6 caracteres.")
      } else {
        setError("Error de autenticación. Intenta nuevamente.")
      }
    } finally {
      setLoading(false)
    }
  }

  const toggleMode = () => {
    setIsRegistering(!isRegistering)
    setError("")
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">EcoExplora</h1>
          <h2 className="auth-subtitle">
            {isRegistering ? "Crear Cuenta" : "Iniciar Sesión"}
          </h2>
        </div>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email:</label>
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                width: "100%",
              }}
            >
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="tu_usuario"
                required
                className="form-input"
                style={{
                  width: "100%",
                  paddingRight: "105px",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  right: "12px",
                  color: "#a0aec0",
                  fontSize: "0.95rem",
                  pointerEvents: "none",
                  userSelect: "none",
                }}
              >
                @gmail.com
              </span>
            </div>
          </div>

          <div className="form-group last">
            <label className="form-label">Contraseña:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="form-input"
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Cargando..." : isRegistering ? "Registrarse" : "Ingresar"}
          </button>
        </form>

        <button type="button" onClick={toggleMode} className="btn-toggle">
          {isRegistering
            ? "¿Ya tienes cuenta? Inicia sesión"
            : "¿No tienes cuenta? Regístrate aquí"}
        </button>
      </div>
    </div>
  )
}