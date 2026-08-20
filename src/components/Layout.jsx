import { Outlet } from "react-router-dom"
import BarraNavegacion from "./BarraNavegacion"
import Footer from "./Footer"

function Layout() {
  return (
    <div className="App">
      <BarraNavegacion />
      <main className="contenido-principal">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
