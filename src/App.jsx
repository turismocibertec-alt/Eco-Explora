import { Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import Layout from "./components/Layout"
import ScrollAlTop from "./components/ScrollAlTop"

// Páginas de la aplicación
import { AuthPage } from "./pages/AuthPage"
import Index from "./pages/Inicio"
import Explora from "./pages/Explora"
import EcoRutas from "./pages/EcoRutas"
import Comunidad from "./pages/Comunidad"
import Blog from "./pages/Blog"
import Contacto from "./pages/Contacto"

import "./App.css"

function App() {
  const { user } = useAuth()

  return (
    <>
      <ScrollAlTop />
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Index />} />
          <Route path="explora" element={<Explora />} />
          <Route path="ecorutas" element={<EcoRutas />} />
          <Route path="comunidad" element={<Comunidad />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contacto" element={<Contacto />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App