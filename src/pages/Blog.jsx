import { useState } from "react"
import Banner from "../components/Blog/Banner"
import Informacion from "../components/Blog/Informacion"
import Lugares from "../components/Blog/Lugares"
import Consejos from "../components/Blog/Consejos"
import Departamentos from "../components/Blog/Departamentos"

import { departamentos } from "../data/blog"

import "../styles/blog.css"

function Blog() {
  const [departamentoSeleccionado, setDepartamentoSeleccionado] = useState(null)
  const seleccionarDepartamento = (nombre) => {
    const departamento = departamentos[nombre]
    if (departamento) {
      setDepartamentoSeleccionado(departamento)
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }
  }
  const volverPrincipal = () => {
    setDepartamentoSeleccionado(null)
    setTimeout(() => {
      const departamentosSection = document.querySelector(".blog-departamentos")
      if (departamentosSection) {
        departamentosSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }, 100)
  }
  return (
    <div className="blog-principal">
      {!departamentoSeleccionado ? (
        <>
          <Banner />
          <main className="blog-main">
            <Informacion />
            <section className="blog-colDer">
              <Lugares />
              <Consejos />
            </section>
          </main>
          <section className="blog-departamentos" id="departamentos">
            <h3>Descubre los 24 destinos del Perú</h3>
            <div className="blog-departamento">
              {Object.keys(departamentos).map((nombre) => (
                <button
                  key={nombre}
                  type="button"
                  onClick={() => seleccionarDepartamento(nombre)}
                  style={{
                    transition: "transform 0.25s ease, box-shadow 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)"

                    e.currentTarget.style.boxShadow =
                      "0 10px 18px rgba(0, 0, 0, 0.25)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)"

                    e.currentTarget.style.boxShadow = "none"
                  }}
                >
                  {nombre}
                </button>
              ))}
            </div>
          </section>
        </>
      ) : (
        <Departamentos
          departamentoSeleccionado={departamentoSeleccionado}
          onVolver={volverPrincipal}
        />
      )}
    </div>
  )
}
export default Blog
