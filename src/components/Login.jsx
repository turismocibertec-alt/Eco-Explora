import { useState } from "react"
import { useAuth } from "../context/AuthContext"

export default function Login() {
  const [esRegistro, setEsRegistro] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const { login, signup } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Formateamos el correo asegurando que no lleve @ duplicados
    const cleanUsername = username.trim().replace(/@.*$/, "")
    const fullEmail = `${cleanUsername}@gmail.com`

    try {
      if (esRegistro) {
        await signup(fullEmail, password)
      } else {
        await login(fullEmail, password)
      }
    } catch (err) {
      if (err.code === "auth/invalid-credential") {
        setError(
          'Correo o contraseña incorrectos. Si no tienes cuenta, haz clic en "Crear cuenta".',
        )
      } else if (err.code === "auth/email-already-in-use") {
        setError('El correo ya está registrado. Selecciona "Iniciar sesión".')
      } else if (err.code === "auth/weak-password") {
        setError("La contraseña debe tener al menos 6 caracteres.")
      } else {
        setError("Error de autenticación. Intenta nuevamente.")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-5 d-flex justify-content-center">
      <div
        className="card p-4 shadow-sm"
        style={{ maxWidth: "420px", width: "100%" }}
      >
        <p className="text-center text-muted small mb-1">Acceso</p>
        <h3 className="text-center fw-bold mb-3">
          Iniciar sesión con Firebase Auth
        </h3>
        <p className="text-center text-muted small mb-4">
          Activa el proveedor Email/Password en Firebase Authentication para
          gestionar las publicaciones.
        </p>

        <div className="d-flex justify-content-center gap-2 mb-4">
          <button
            type="button"
            className={`btn btn-sm ${!esRegistro ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => {
              setEsRegistro(false)
              setError("")
            }}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            className={`btn btn-sm ${esRegistro ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => {
              setEsRegistro(true)
              setError("")
            }}
          >
            Crear cuenta
          </button>
        </div>

        {error && (
          <div className="alert alert-danger py-2 small text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label small text-muted">
              Correo electrónico
            </label>
            <div className="google-input-wrapper">
              <input
                type="text"
                className="google-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <span className="google-suffix">@gmail.com</span>
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label small text-muted">Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-dark w-100 py-2"
          >
            {loading ? "Cargando..." : esRegistro ? "Registrar" : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  )
}
